import { ICON_STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/constants";
import { IconStatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/iconStatusChip";
import { type JSX } from "react";
import { METADATA_ENTRY_ICON_STATUS_CHIP_PROPS } from "./constants";
import { MinorErrorChip } from "./metadataEntryIconStatusChip.styles";
import { type MetadataEntryIconStatusChipProps } from "./types";

/**
 * findable-ui's `IconStatusChip`, plus the metadata entry sheets' `minorError` status: the error icon in the warning
 * colours, for a sheet with one error.
 * @param props - Icon status chip props; `status` is one of `METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS`.
 * @param props.status - Chip status.
 * @returns The icon status chip.
 */
export const MetadataEntryIconStatusChip = ({
  status,
  ...props
}: MetadataEntryIconStatusChipProps): JSX.Element => {
  if (status === METADATA_ENTRY_ICON_STATUS_CHIP_PROPS.STATUS.MINOR_ERROR) {
    // `blocked` gives the error icon; the styles replace its background and text.
    return (
      <MinorErrorChip
        {...props}
        status={ICON_STATUS_CHIP_PROPS.STATUS.BLOCKED}
      />
    );
  }
  return <IconStatusChip {...props} status={status} />;
};
