import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import { type SxProps } from "@mui/material";

/**
 * Lays out the key beside its value, wrapping when the cell is narrow.
 */
export const BOX_SX: SxProps = {
  flexDirection: STACK_PROPS.DIRECTION.ROW,
  flexWrap: STACK_PROPS.FLEX_WRAP.WRAP,
  gap: 1,
};
