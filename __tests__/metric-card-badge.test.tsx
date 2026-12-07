import { MetricCard } from "@/app/views/AtlasStatusView/components/StatusDashboard/components/MetricCard/metricCard";
import {
  BADGE_VARIANT,
  type BadgeVariant,
} from "@/app/views/AtlasStatusView/components/StatusDashboard/types";
import { getChip, renderWithTheme } from "@/testing/chips";
import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { matchers } from "@emotion/jest";
import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";

expect.extend(matchers);

const LABEL = "4 things";

/**
 * Renders a metric card whose badge has the given variant.
 * @param variant - Badge variant.
 */
function renderCard(variant: BadgeVariant): void {
  renderWithTheme(
    <MetricCard
      card={{
        badge: { label: LABEL, variant },
        progress: 0,
        sections: [],
        title: "Title",
        total: 4,
      }}
    />,
  );
}

describe("MetricCard badge", () => {
  it.each([
    [BADGE_VARIANT.CAUTION, "In progress"],
    [BADGE_VARIANT.ERROR, "Blocked"],
    [BADGE_VARIANT.SUCCESS, "Done"],
  ])(
    "renders %s as the %s status, with its icon and the regular label",
    (variant, statusName) => {
      renderCard(variant);
      const chip = getChip(LABEL);
      expect(chip).toHaveTextContent(`${statusName}: ${LABEL}`);
      expect(chip.querySelector(".MuiChip-icon")).not.toBeNull();
      expect(chip).toHaveStyleRule("font", FONT.BODY_SMALL_400, {
        target: ".MuiChip-label",
      });
    },
  );

  it("renders the neutral badge as a grey chip with no icon, no status name and the regular label", () => {
    renderCard(BADGE_VARIANT.DEFAULT);
    const chip = getChip(LABEL);
    expect(chip.textContent).toBe(LABEL);
    expect(chip.querySelector(".MuiChip-icon")).toBeNull();
    expect(chip).toHaveStyleRule("background-color", PALETTE.SMOKE_MAIN);
    expect(chip).toHaveStyleRule("font", FONT.BODY_SMALL_400, {
      target: ".MuiChip-label",
    });
  });
});
