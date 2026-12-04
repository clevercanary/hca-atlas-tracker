import { type CAP_INGEST_STATUS } from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { APP_STATUS_CHIP_PROPS } from "@/app/components/common/AppStatusChip/constants";
import { type AppStatusChipColor } from "@/app/components/common/AppStatusChip/types";

export const CAP_INGEST_STATUS_COLOR: Record<
  CAP_INGEST_STATUS,
  AppStatusChipColor
> = {
  CAP_READY: APP_STATUS_CHIP_PROPS.COLOR.SUCCESS,
  CAP_VALIDATION_FAILED: APP_STATUS_CHIP_PROPS.COLOR.ERROR,
  INFO_REQUIRED: APP_STATUS_CHIP_PROPS.COLOR.WARNING,
  NEEDS_VALIDATION: APP_STATUS_CHIP_PROPS.COLOR.WARNING,
  NOT_REQUIRED: APP_STATUS_CHIP_PROPS.COLOR.DEFAULT,
  PUBLISHED: APP_STATUS_CHIP_PROPS.COLOR.SUCCESS_DARK,
};

export const CAP_INGEST_STATUS_LABEL: Record<CAP_INGEST_STATUS, string> = {
  CAP_READY: "CAP Ready",
  CAP_VALIDATION_FAILED: "CAP Validation Failed",
  INFO_REQUIRED: "Info Required",
  NEEDS_VALIDATION: "Needs Validation",
  NOT_REQUIRED: "Not Required",
  PUBLISHED: "Published",
};

export const CAP_INGEST_STATUS_TOOLTIP: Partial<
  Record<CAP_INGEST_STATUS, string>
> = {
  INFO_REQUIRED: "Set the Reprocessed Status to continue",
};
