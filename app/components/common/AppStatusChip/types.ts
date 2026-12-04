import { type StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import { type APP_STATUS_CHIP_PROPS } from "./constants";

/**
 * An `AppStatusChip` colour, one of `APP_STATUS_CHIP_PROPS.COLOR`.
 */
export type AppStatusChipColor =
  (typeof APP_STATUS_CHIP_PROPS.COLOR)[keyof typeof APP_STATUS_CHIP_PROPS.COLOR];

/**
 * `StatusChip`'s props, with a `color` that may also be `successDark`.
 */
export interface AppStatusChipProps extends Omit<StatusChipProps, "color"> {
  color: AppStatusChipColor;
}
