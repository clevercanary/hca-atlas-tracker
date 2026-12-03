import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";

/**
 * `AppStatusChip`'s prop values: findable-ui's `StatusChip` colours plus the tracker's `successDark`.
 */
export const APP_STATUS_CHIP_PROPS = {
  COLOR: {
    ...STATUS_CHIP_PROPS.COLOR,
    SUCCESS_DARK: "successDark",
  },
} as const;
