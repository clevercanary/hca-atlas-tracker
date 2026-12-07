import { type IconStatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/types";
import { type METADATA_ENTRY_ICON_STATUS_CHIP_PROPS } from "./constants";

/**
 * A `MetadataEntryIconStatusChip` status, one of `METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS`.
 */
export type MetadataEntryIconStatus =
  (typeof METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS)[keyof typeof METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS];

/**
 * `IconStatusChip`'s props, with a `status` that may also be `minorError`.
 */
export interface MetadataEntryIconStatusChipProps extends Omit<
  IconStatusChipProps,
  "status"
> {
  status: MetadataEntryIconStatus;
}
