import { AppStatusChip } from "@/app/components/common/AppStatusChip/appStatusChip";
import { type JSX, forwardRef } from "react";
import { type Props } from "./types";

export const Chip = forwardRef<HTMLDivElement, Props>(function Chip(
  { viewProps }: Props,
  ref,
): JSX.Element {
  // The input renders this component only when its view builder returns view props.
  if (!viewProps) throw new Error("Chip input rendered without view props");
  return <AppStatusChip {...viewProps} ref={ref} />;
});
