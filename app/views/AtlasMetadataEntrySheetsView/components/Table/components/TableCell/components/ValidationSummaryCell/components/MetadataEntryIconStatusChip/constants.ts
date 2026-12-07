import { ICON_STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/constants";

/**
 * `MetadataEntryIconStatusChip`'s prop values: findable-ui's `IconStatusChip` statuses plus the metadata entry
 * sheets' `minorError`.
 */
export const METADATA_ENTRY_ICON_STATUS_CHIP_PROPS = {
  STATUS: {
    ...ICON_STATUS_CHIP_PROPS.STATUS,
    MINOR_ERROR: "minorError",
  },
} as const;
