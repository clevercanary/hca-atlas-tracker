/**
 * @jest-environment node
 */
// Runs the real Google client against a stubbed `fetch`, as the other tests mock `googleapis`.
import { InvalidSheetError } from "@/app/utils/google-sheets";
import { generateKeyPairSync } from "node:crypto";

// `__mocks__/googleapis.ts` replaces the package unless a test opts out.
jest.unmock("googleapis");

const CLIENT_EMAIL = "tracker@example.com";
const SHEET_URL = "https://docs.google.com/spreadsheets/d/sheet-foo/edit";
const SHEETS_API_URL =
  /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/sheet-foo$/;
// The host differs between versions of the client.
const TOKEN_URL = /^https:\/\/(oauth2|www)\.googleapis\.com\/.*token$/;

const fetchMock = jest.fn<Promise<Response>, [string | URL, RequestInit]>();

/**
 * Answer the token request with a test token, and the Sheets request with the given response.
 * @param status - HTTP status of the Sheets response.
 * @param body - JSON body of the Sheets response.
 */
function mockSheetsResponse(status: number, body: unknown): void {
  fetchMock.mockImplementation(async (url) => {
    if (TOKEN_URL.test(String(url)))
      return Response.json({ access_token: "test-token", expires_in: 3600 });
    if (SHEETS_API_URL.test(String(url)))
      return Response.json(body, { status });
    throw new Error(`Unexpected request to ${url}`);
  });
}

/**
 * Get the options of the one request made to a matching URL.
 * @param urlPattern - Pattern the requested URL matches.
 * @returns request options.
 */
function getRequestInit(urlPattern: RegExp): RequestInit {
  const calls = fetchMock.mock.calls.filter(([url]) =>
    urlPattern.test(String(url)),
  );
  expect(calls).toHaveLength(1);
  return calls[0][1];
}

/**
 * Make a Google API error body.
 * @param code - HTTP status code.
 * @param status - Google API status name.
 * @returns error body.
 */
function makeErrorBody(code: number, status: string): unknown {
  return { error: { code, message: `Test ${status}`, status } };
}

describe("getSheetTitle with the real Google client", () => {
  const initialEnv = { ...process.env };
  let getSheetTitle: (spreadsheetUrl: string) => Promise<string | null>;

  beforeAll(async () => {
    // `gaxios` uses `window.fetch` when there is a `window`, and can choose as it loads, so load it after this.
    Object.assign(globalThis, { window: { fetch: fetchMock } });
    ({ getSheetTitle } = await import("@/app/utils/google-sheets-api"));
    const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
    process.env.GOOGLE_SERVICE_ACCOUNT = JSON.stringify({
      client_email: CLIENT_EMAIL,
      private_key: privateKey.export({ format: "pem", type: "pkcs8" }),
      type: "service_account",
    });
    process.env.SERVICE_ACCOUNT_EMAIL = CLIENT_EMAIL;
  });

  beforeEach(() => {
    fetchMock.mockReset();
    // The client warns that its `credentials` option is deprecated.
    jest.spyOn(console, "warn").mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(() => {
    process.env = initialEnv;
    Reflect.deleteProperty(globalThis, "window");
  });

  it("signs in as the service account and returns the title", async () => {
    mockSheetsResponse(200, { properties: { title: "Sheet Foo" } });

    await expect(getSheetTitle(SHEET_URL)).resolves.toEqual("Sheet Foo");

    const assertion = new URLSearchParams(
      String(getRequestInit(TOKEN_URL).body),
    ).get("assertion");
    const claims = JSON.parse(
      Buffer.from(String(assertion).split(".")[1], "base64url").toString(),
    );
    expect(claims).toMatchObject({
      aud: expect.stringMatching(TOKEN_URL),
      iss: CLIENT_EMAIL,
      scope: "https://www.googleapis.com/auth/spreadsheets.readonly",
    });
    expect(
      new Headers(getRequestInit(SHEETS_API_URL).headers).get("authorization"),
    ).toEqual("Bearer test-token");
  });

  it("throws InvalidSheetError saying the sheet does not exist on a 404 response", async () => {
    mockSheetsResponse(404, makeErrorBody(404, "NOT_FOUND"));

    const error = await getSheetTitle(SHEET_URL).catch((e) => e);

    expect(error).toBeInstanceOf(InvalidSheetError);
    expect(error.message).toContain("does not exist");
  });

  it("throws InvalidSheetError asking to share the sheet on a 403 response", async () => {
    mockSheetsResponse(403, makeErrorBody(403, "PERMISSION_DENIED"));

    const error = await getSheetTitle(SHEET_URL).catch((e) => e);

    expect(error).toBeInstanceOf(InvalidSheetError);
    expect(error.message).toContain(`share it with ${CLIENT_EMAIL}`);
  });

  it("rethrows the client's error on any other failed response", async () => {
    mockSheetsResponse(400, makeErrorBody(400, "INVALID_ARGUMENT"));

    const error = await getSheetTitle(SHEET_URL).catch((e) => e);

    expect(error).not.toBeInstanceOf(InvalidSheetError);
    expect(error.response.status).toEqual(400);
  });
});
