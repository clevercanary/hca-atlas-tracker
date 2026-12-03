import { FILE_VALIDATION_STATUS_NAME_LABEL } from "@/app/apis/catalog/hca-atlas-tracker/common/constants";
import { type FILE_VALIDATION_STATUS } from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { type StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import { VALIDATION_STATUS_COLOR } from "./constants";

/**
 * Build props for the validation status ValidationStatusChipCell component.
 * @param validationStatus - Validation status.
 * @returns Props to be used for the ValidationStatusChipCell component.
 */
export function buildValidationStatus(
  validationStatus: FILE_VALIDATION_STATUS,
): Pick<StatusChipProps, "color" | "label"> {
  return {
    color: VALIDATION_STATUS_COLOR[validationStatus],
    label: FILE_VALIDATION_STATUS_NAME_LABEL[validationStatus],
  };
}
