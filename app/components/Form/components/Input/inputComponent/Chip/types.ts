import { type AppStatusChipProps } from "@/app/components/common/AppStatusChip/types";
import { type InputBaseComponentProps } from "@mui/material";

export type Props = InputBaseComponentProps & {
  viewProps?: Pick<AppStatusChipProps, "color" | "label">;
};
