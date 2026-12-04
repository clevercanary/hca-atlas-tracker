import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { Tooltip } from "@mui/material";
import { type JSX } from "react";
import { type Props } from "./types";

export const ValidationStatusChipCell = ({
  errorMessage,
  ...chipProps
}: Props): JSX.Element | null => {
  return (
    <Tooltip
      arrow
      disableInteractive={false}
      placement="right"
      title={errorMessage}
    >
      {/* The span here serves as a wrapper that can receive the ref provided by `Tooltip` */}
      <span>
        <StatusChip {...chipProps} />
      </span>
    </Tooltip>
  );
};
