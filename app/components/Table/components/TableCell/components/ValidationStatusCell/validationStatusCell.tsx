import {
  FILE_VALIDATION_STATUS,
  INTEGRITY_STATUS,
} from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { type JSX } from "react";
import { ValidationStatus } from "./components/ValidationStatus/validationStatus";
import { ValidationStatusChipCell } from "./components/ValidationStatusChipCell/validationStatusChipCell";
import { ValidationSummary } from "./components/ValidationSummary/validationSummary";
import { type Props } from "./entities";

export const ValidationStatusCell = ({
  backOrigin,
  componentAtlasId,
  row,
  sourceDatasetId,
  validationRoute,
}: Props): JSX.Element | null => {
  const { original } = row;
  const {
    atlasId,
    integrityStatus,
    validationErrorMessage,
    validationStatus,
    validationSummary,
  } = original;
  const reprocessedStatus =
    "reprocessedStatus" in original ? original.reprocessedStatus : undefined;

  // Render validation results if validation status is completed.
  if (validationStatus === FILE_VALIDATION_STATUS.COMPLETED) {
    if (validationSummary !== null)
      // Render summary if present
      return (
        <ValidationSummary
          atlasId={atlasId}
          backOrigin={backOrigin}
          componentAtlasId={componentAtlasId}
          reprocessedStatus={reprocessedStatus}
          sourceDatasetId={sourceDatasetId}
          validationErrorMessage={validationErrorMessage}
          validationRoute={validationRoute}
          validationSummary={validationSummary}
        />
      );
    else if (integrityStatus === INTEGRITY_STATUS.INVALID)
      // If summary is absent, integrity should be invalid and a chip is rendered
      return (
        <ValidationStatusChipCell
          color={STATUS_CHIP_PROPS.COLOR.ERROR}
          label="Integrity failed"
          errorMessage={validationErrorMessage}
        />
      );
    else
      // If both types of result are somehow missing, render a fallback to communicate this
      return (
        <ValidationStatusChipCell
          color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
          label="Results not found"
          errorMessage={validationErrorMessage}
        />
      );
  }

  // Render validation status otherwise.
  return (
    <ValidationStatus
      validationErrorMessage={validationErrorMessage}
      validationStatus={validationStatus}
    />
  );
};
