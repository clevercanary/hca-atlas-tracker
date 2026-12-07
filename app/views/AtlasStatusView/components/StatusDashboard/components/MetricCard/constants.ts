import {
  BADGE_VARIANT,
  SECTION_STATUS,
  type SectionStatus,
} from "@/app/views/AtlasStatusView/components/StatusDashboard/types";
import { ICON_STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/constants";
import { type IconStatus } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/types";
import { ErrorIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/ErrorIcon/errorIcon";
import { InProgressIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/InProgressIcon/inProgressIcon";
import { SuccessIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/SuccessIcon/successIcon";
import { type SvgIconProps } from "@mui/material";
import { type ComponentType } from "react";
import { type IconBadgeVariant } from "./types";

// Badge status per variant. The neutral "default" badge (nothing validated yet)
// has no status: it is a grey `StatusChip`, with no icon.
export const BADGE_STATUS: Record<IconBadgeVariant, IconStatus> = {
  [BADGE_VARIANT.CAUTION]: ICON_STATUS_CHIP_PROPS.STATUS.IN_PROGRESS,
  [BADGE_VARIANT.ERROR]: ICON_STATUS_CHIP_PROPS.STATUS.BLOCKED,
  [BADGE_VARIANT.SUCCESS]: ICON_STATUS_CHIP_PROPS.STATUS.DONE,
};

// Rollup icon + colour shown on a section heading. `color` is a theme palette
// path resolved via the `sx` prop. PASS green, ERROR red, and WARNING/PENDING
// amber (work to do — outstanding items, or a validation block with nothing
// validated yet).
export const SECTION_STATUS_CONFIG: Record<
  SectionStatus,
  { color: string; Icon: ComponentType<SvgIconProps> }
> = {
  [SECTION_STATUS.ERROR]: { Icon: ErrorIcon, color: "alert.main" },
  [SECTION_STATUS.PASS]: { Icon: SuccessIcon, color: "success.main" },
  [SECTION_STATUS.PENDING]: { Icon: InProgressIcon, color: "caution.main" },
  [SECTION_STATUS.WARNING]: { Icon: InProgressIcon, color: "caution.main" },
};
