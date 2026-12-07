import { METADATA_ENTRY_ICON_STATUS_CHIP_PROPS } from "./components/MetadataEntryIconStatusChip/constants";
import { type MetadataEntryIconStatus } from "./components/MetadataEntryIconStatusChip/types";

/**
 * Returns the label for the validation summary chip.
 * @param errorCount - Error count.
 * @returns Chip label.
 */
export function getErrorCountLabel(errorCount: number): string {
  switch (errorCount) {
    case 0:
      return "Valid";
    case 1:
      return `${errorCount} error`;
    default:
      return `${errorCount} errors`;
  }
}

/**
 * Returns the status for the validation summary chip.
 * @param errorCount - Error count.
 * @returns Chip status.
 */
export function getErrorCountStatus(
  errorCount: number,
): MetadataEntryIconStatus {
  switch (errorCount) {
    case 0:
      return METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS.DONE;
    case 1:
      return METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS.MINOR_ERROR;
    default:
      return METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS.BLOCKED;
  }
}
