import { type UseQueryResult } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";

jest.mock("@databiosphere/findable-ui/lib/auth/hooks/useAuth", () => ({
  useAuth: jest.fn(),
}));
jest.mock("@/app/hooks/UseFetchActiveUser/query/useQuery", () => ({
  useQuery: jest.fn(),
}));

import { type HCAAtlasTrackerActiveUser } from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { useFetchActiveUser } from "@/app/hooks/UseFetchActiveUser/hook";
import { useQuery } from "@/app/hooks/UseFetchActiveUser/query/useQuery";
import { useAuth } from "@databiosphere/findable-ui/lib/auth/hooks/useAuth";

const AUTH_STATUS_PENDING = "PENDING" as const;
const AUTH_STATUS_SETTLED = "SETTLED" as const;

const USER = { email: "user@example.com" } as HCAAtlasTrackerActiveUser;

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
const mockUseQuery = useQuery as jest.MockedFunction<typeof useQuery>;

/**
 * Build a minimal `useAuth()` return value, typed loosely (we only care about
 * the two fields the hook reads).
 * @param status - Auth status (PENDING or SETTLED).
 * @param isAuthenticated - Whether the user is authenticated.
 * @returns Mock useAuth return.
 */
function authStateOf(
  status: typeof AUTH_STATUS_PENDING | typeof AUTH_STATUS_SETTLED,
  isAuthenticated: boolean,
): ReturnType<typeof useAuth> {
  return { authState: { isAuthenticated, status } } as ReturnType<
    typeof useAuth
  >;
}

/**
 * Build a minimal active-user query result exposing the two fields the hook
 * reads (`data` and `isSuccess`).
 * @param data - The active user (or undefined).
 * @param isSuccess - Whether the query has succeeded.
 * @returns Mock useQuery return.
 */
function queryResultOf(
  data: HCAAtlasTrackerActiveUser | undefined,
  isSuccess: boolean,
): ReturnType<typeof useQuery> {
  return { data, isSuccess } as UseQueryResult<HCAAtlasTrackerActiveUser>;
}

describe("useFetchActiveUser.isSettled", () => {
  beforeEach(() => {
    mockUseAuth.mockReset();
    mockUseQuery.mockReset();
  });

  it.each([
    {
      data: undefined,
      isAuthenticated: false,
      isSettled: false,
      isSuccess: false,
      name: "is false while auth status is PENDING (no user fetched yet)",
      status: AUTH_STATUS_PENDING,
    },
    {
      data: undefined,
      isAuthenticated: false,
      isSettled: true,
      isSuccess: false,
      name: "is true on an unauthenticated visit once auth settles (no fetch attempted)",
      status: AUTH_STATUS_SETTLED,
    },
    {
      data: undefined,
      isAuthenticated: true,
      isSettled: false,
      isSuccess: false,
      name: "is false when authenticated and the user query has not yet succeeded",
      status: AUTH_STATUS_SETTLED,
    },
    {
      data: USER,
      isAuthenticated: true,
      isSettled: true,
      isSuccess: true,
      name: "is true when authenticated and the user query has succeeded with data",
      status: AUTH_STATUS_SETTLED,
    },
    {
      data: undefined,
      isAuthenticated: true,
      isSettled: true,
      isSuccess: true,
      name: "is true on a succeeded query even when no user record was returned",
      status: AUTH_STATUS_SETTLED,
    },
  ])("$name", ({ data, isAuthenticated, isSettled, isSuccess, status }) => {
    mockUseAuth.mockReturnValue(authStateOf(status, isAuthenticated));
    mockUseQuery.mockReturnValue(queryResultOf(data, isSuccess));
    const { result } = renderHook(() => useFetchActiveUser());
    expect(result.current).toEqual({ isSettled, user: data });
  });
});
