import { getDateFromIsoString } from "@/app/utils/date-fns";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { Fragment, type JSX } from "react";
import { type Props } from "./types";

export const ReleaseDateCell = ({ publishedAt }: Props): JSX.Element => {
  if (publishedAt === null) {
    return <StatusChip color={STATUS_CHIP_PROPS.COLOR.INFO} label="Draft" />;
  }

  return <Fragment>{getDateFromIsoString(publishedAt)}</Fragment>;
};
