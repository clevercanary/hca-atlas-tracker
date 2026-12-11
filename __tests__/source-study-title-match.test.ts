import {
  DOI_STATUS,
  type HCAAtlasTrackerDBSourceStudyWithAtlasProperties,
  VALIDATION_ID,
  VALIDATION_STATUS,
} from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { RefreshDataResult } from "@/app/services/common/refresh-service";
import { getProjectInfoById } from "@/app/services/hca-projects";
import { getSourceStudyValidationResults } from "@/app/services/validations";
import { type PoolClient } from "pg";

jest.mock(
  "@/site-config/hca-atlas-tracker/local/authentication/next-auth-config",
);
jest.mock("@/app/services/hca-projects", () => ({
  getProjectInfoById: jest.fn(),
}));
jest.mock("@/app/services/cellxgene");

const HCA_PROJECT_ID = "hca-project-title-match";

const CLIENT = {
  query: jest.fn().mockResolvedValue({ rows: [] }),
} as unknown as PoolClient;

describe("source study title validation", () => {
  it.each([
    ["an identical title", "A lung atlas", "A lung atlas"],
    ["inline tags", "A Homo sapiens atlas", "A <i>Homo sapiens</i> atlas"],
    ["tags inside a word", "CD4+ T cells", "<p>CD4<sup>+</sup> T cells</p>"],
    ["a bare less-than sign", "Donors aged < 5", "Donors aged &lt; 5"],
    ["script content", "A lung atlas", "A lung atlas<script>foo()</script>"],
  ])("passes for %s", async (_, publicationTitle, projectTitle) => {
    expect(await getTitleStatus(publicationTitle, projectTitle)).toEqual(
      VALIDATION_STATUS.PASSED,
    );
  });

  it("fails when the text inside tags differs", async () => {
    expect(
      await getTitleStatus("A lung atlas", "A <i>heart</i> atlas"),
    ).toEqual(VALIDATION_STATUS.FAILED);
  });
});

/**
 * Get the status of the validation that compares a source study's publication title with its HCA project's title.
 * @param publicationTitle - Publication title.
 * @param projectTitle - HCA project title.
 * @returns status of the title validation.
 */
async function getTitleStatus(
  publicationTitle: string,
  projectTitle: string,
): Promise<string | undefined> {
  jest.mocked(getProjectInfoById).mockReturnValue(
    RefreshDataResult.ok({
      atlases: [],
      doi: null,
      hasPrimaryData: true,
      id: HCA_PROJECT_ID,
      networks: [],
      title: projectTitle,
    }),
  );
  const results = await getSourceStudyValidationResults(
    makeSourceStudy(publicationTitle),
    CLIENT,
  );
  return results.find(
    ({ validationId }) =>
      validationId ===
      VALIDATION_ID.SOURCE_STUDY_TITLE_MATCHES_HCA_DATA_REPOSITORY,
  )?.validationStatus;
}

/**
 * Make a published source study that is linked to the test HCA project.
 * @param title - Publication title.
 * @returns source study.
 */
function makeSourceStudy(
  title: string,
): HCAAtlasTrackerDBSourceStudyWithAtlasProperties {
  return {
    atlas_names: [],
    atlas_short_names: [],
    atlas_versions: [],
    created_at: new Date(0),
    doi: "10.123/title-match",
    id: "source-study-title-match",
    networks: [],
    study_info: {
      capId: null,
      cellxgeneCollectionId: null,
      doiStatus: DOI_STATUS.OK,
      hcaProjectId: HCA_PROJECT_ID,
      metadataSpreadsheets: [],
      publication: {
        authors: [{ name: "Foo", personalName: null }],
        hasPreprintDoi: null,
        journal: "Bar",
        preprintOfDoi: null,
        publicationDate: "2024-05-22",
        title,
      },
      unpublishedInfo: null,
    },
    updated_at: new Date(0),
  };
}
