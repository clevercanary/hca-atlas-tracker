import {
  STATUS_LABEL,
  UNPUBLISHED,
} from "@/app/apis/catalog/hca-atlas-tracker/common/constants";
import {
  ATLAS_STATUS,
  CAP_INGEST_STATUS,
  FILE_VALIDATION_STATUS,
  type HCAAtlasTrackerListAtlas,
  type HCAAtlasTrackerListValidationRecord,
  type HCAAtlasTrackerSourceStudy,
  TASK_STATUS,
  VALIDATION_ID,
} from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import {
  buildSourceStudyHcaDataRepositoryStatus,
  buildStatus,
  buildTaskStatus,
  getAtlasPublishStatusChipProps,
  getAtlasStatusChipProps,
} from "@/app/viewModelBuilders/catalog/hca-atlas-tracker/common/viewModelBuilders";
import {
  buildCAPIngestStatus,
  buildReleaseDate,
  buildValidationStatus,
} from "@/app/views/ComponentAtlasView/common/viewBuilders";
import { describe, expect, it } from "@jest/globals";

/**
 * Builds a source study with the given HCA Data Repository task statuses.
 * @param ingest - Status of the "in HCA Data Repository" task.
 * @param primaryData - Status of the "has primary data" task.
 * @returns Source study holding only those tasks.
 */
function sourceStudy(
  ingest: TASK_STATUS,
  primaryData?: TASK_STATUS,
): HCAAtlasTrackerSourceStudy {
  const tasks = [
    {
      taskStatus: ingest,
      validationId: VALIDATION_ID.SOURCE_STUDY_IN_HCA_DATA_REPOSITORY,
    },
  ];
  if (primaryData)
    tasks.push({
      taskStatus: primaryData,
      validationId: VALIDATION_ID.SOURCE_STUDY_HCA_PROJECT_HAS_PRIMARY_DATA,
    });
  return { tasks } as unknown as HCAAtlasTrackerSourceStudy;
}

describe("getAtlasStatusChipProps", () => {
  it.each([
    [ATLAS_STATUS.OC_ENDORSED, "success", "OC endorsed"],
    [ATLAS_STATUS.IN_PROGRESS, "warning", "In progress"],
    ["OTHER" as ATLAS_STATUS, "default", "Unspecified"],
  ])("maps %s to a %s chip labelled %s", (status, color, label) => {
    expect(getAtlasStatusChipProps(status)).toEqual({ color, label });
  });

  it("builds the atlas list status from the atlas's status", () => {
    const atlas = {
      status: ATLAS_STATUS.OC_ENDORSED,
    } as HCAAtlasTrackerListAtlas;
    expect(buildStatus(atlas)).toEqual({
      color: "success",
      label: "OC endorsed",
    });
  });
});

describe("getAtlasPublishStatusChipProps", () => {
  it("returns an info Draft chip when the atlas is unpublished", () => {
    expect(getAtlasPublishStatusChipProps(null)).toEqual({
      color: "info",
      label: "Draft",
    });
  });

  it("returns a success Published chip when the atlas is published", () => {
    expect(getAtlasPublishStatusChipProps("2026-01-01T00:00:00Z")).toEqual({
      color: "success",
      label: "Published",
    });
  });
});

describe("buildTaskStatus", () => {
  it.each([
    [TASK_STATUS.BLOCKED, "warning", "Blocked"],
    [TASK_STATUS.DONE, "success", "Complete"],
    [TASK_STATUS.IN_PROGRESS, "warning", "In progress"],
    [TASK_STATUS.TODO, "info", "To do"],
    ["OTHER" as TASK_STATUS, "default", "Unspecified"],
  ])("maps %s to a %s chip labelled %s", (taskStatus, color, label) => {
    const task = { taskStatus } as HCAAtlasTrackerListValidationRecord;
    expect(buildTaskStatus(task)).toEqual({ color, label });
  });
});

describe("buildSourceStudyHcaDataRepositoryStatus", () => {
  it.each([
    [TASK_STATUS.DONE, TASK_STATUS.DONE, STATUS_LABEL.FASTQS, "done"],
    [
      TASK_STATUS.DONE,
      TASK_STATUS.BLOCKED,
      STATUS_LABEL.FASTQS_BLOCKED,
      "blocked",
    ],
    [
      TASK_STATUS.DONE,
      TASK_STATUS.TODO,
      STATUS_LABEL.NEEDS_FASTQS,
      "partiallyComplete",
    ],
    [TASK_STATUS.TODO, undefined, STATUS_LABEL.TODO, "required"],
  ])(
    "ingest %s and primary data %s give %s with status %s",
    (ingest, primaryData, label, status) => {
      expect(
        buildSourceStudyHcaDataRepositoryStatus(
          sourceStudy(ingest, primaryData),
        ),
      ).toEqual({ label, status });
    },
  );
});

describe("ComponentAtlasView view builders", () => {
  it.each([
    [CAP_INGEST_STATUS.CAP_READY, "success", "CAP Ready"],
    [CAP_INGEST_STATUS.CAP_VALIDATION_FAILED, "error", "CAP Validation Failed"],
    [CAP_INGEST_STATUS.INFO_REQUIRED, "warning", "Info Required"],
    [CAP_INGEST_STATUS.NEEDS_VALIDATION, "warning", "Needs Validation"],
    [CAP_INGEST_STATUS.NOT_REQUIRED, "default", "Not Required"],
    [CAP_INGEST_STATUS.PUBLISHED, "successDark", "Published"],
  ])(
    "maps CAP ingest status %s to a %s chip labelled %s",
    (status, color, label) => {
      expect(buildCAPIngestStatus(status)).toEqual({ color, label });
    },
  );

  it("returns an info Draft chip for an unpublished release date", () => {
    expect(buildReleaseDate(UNPUBLISHED)).toEqual({
      color: "info",
      label: "Draft",
    });
  });

  it("returns no chip for a set release date", () => {
    expect(buildReleaseDate("2026-01-01")).toBeUndefined();
  });

  it.each([
    [FILE_VALIDATION_STATUS.COMPLETED, "success", "Completed"],
    [FILE_VALIDATION_STATUS.JOB_FAILED, "error", "Job failed"],
    [FILE_VALIDATION_STATUS.PENDING, "info", "Pending"],
    [FILE_VALIDATION_STATUS.REQUESTED, "warning", "In progress"],
    [FILE_VALIDATION_STATUS.REQUEST_FAILED, "error", "Request failed"],
    [FILE_VALIDATION_STATUS.RESULTS_NOT_LOADED, "error", "Results not loaded"],
    [FILE_VALIDATION_STATUS.STALE, "info", "Stale"],
  ])(
    "maps validation status %s to a %s chip labelled %s",
    (status, color, label) => {
      expect(buildValidationStatus(status)).toEqual({ color, label });
    },
  );
});
