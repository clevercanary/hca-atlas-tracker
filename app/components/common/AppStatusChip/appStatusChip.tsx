import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { type JSX } from "react";
import { SuccessDarkChip } from "./appStatusChip.styles";
import { APP_STATUS_CHIP_PROPS } from "./constants";
import { type AppStatusChipProps } from "./types";

/**
 * findable-ui's `StatusChip`, plus the tracker's `successDark` colour (a dark green chip with light green text), which
 * CAP ingest uses for "Published".
 * @param props - Status chip props; `color` is one of `APP_STATUS_CHIP_PROPS.COLOR`.
 * @param props.color - Chip colour.
 * @returns The status chip.
 */
export const AppStatusChip = ({
  color,
  ...props
}: AppStatusChipProps): JSX.Element => {
  if (color === APP_STATUS_CHIP_PROPS.COLOR.SUCCESS_DARK) {
    // StatusChip needs one of its own colours; the styles replace its background and text.
    return (
      <SuccessDarkChip {...props} color={STATUS_CHIP_PROPS.COLOR.SUCCESS} />
    );
  }
  return <StatusChip {...props} color={color} />;
};
