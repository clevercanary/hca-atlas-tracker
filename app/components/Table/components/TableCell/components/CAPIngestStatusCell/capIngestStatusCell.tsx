import { AppStatusChip } from "@/app/components/common/AppStatusChip/appStatusChip";
import { Tooltip } from "@mui/material";
import { type JSX } from "react";
import {
  CAP_INGEST_STATUS_COLOR,
  CAP_INGEST_STATUS_LABEL,
  CAP_INGEST_STATUS_TOOLTIP,
} from "./constants";
import { type Props } from "./entities";

export const CAPIngestStatusCell = ({ row }: Props): JSX.Element | null => {
  const status = row.original.capIngestStatus;
  const tooltip = CAP_INGEST_STATUS_TOOLTIP[status];
  return (
    <Tooltip title={tooltip}>
      <span>
        <AppStatusChip
          color={CAP_INGEST_STATUS_COLOR[status]}
          label={CAP_INGEST_STATUS_LABEL[status]}
        />
      </span>
    </Tooltip>
  );
};
