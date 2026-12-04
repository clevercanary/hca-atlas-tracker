import { type StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";

/**
 * Props for the validation status chip: the chip's colour and label, and the
 * error message its tooltip shows.
 */
export interface Props extends Pick<StatusChipProps, "color" | "label"> {
  errorMessage: string | null;
}
