import {
  type BADGE_VARIANT,
  type BadgeVariant,
  type MetricCardModel,
} from "@/app/views/AtlasStatusView/components/StatusDashboard/types";

/**
 * A badge variant drawn with an `IconStatusChip`: every variant but the neutral `DEFAULT`.
 */
export type IconBadgeVariant = Exclude<
  BadgeVariant,
  typeof BADGE_VARIANT.DEFAULT
>;

export interface Props {
  card: MetricCardModel;
}
