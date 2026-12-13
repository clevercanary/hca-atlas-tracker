import { Stack, type StackProps } from "@mui/material";
import { type JSX } from "react";

export const KeyValuesElType = (props: StackProps): JSX.Element => {
  return <Stack {...props} spacing={1} useFlexGap />;
};
