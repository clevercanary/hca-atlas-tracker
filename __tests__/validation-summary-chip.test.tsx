import { type ValidationSummaryCellProps } from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/types";
import { ValidationSummaryCell } from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/validationSummaryCell";
import { type MetadataEntrySheet } from "@/app/views/AtlasMetadataEntrySheetsView/entities";
import { getChip, renderWithTheme } from "@/testing/chips";
import { ErrorIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/ErrorIcon/errorIcon";
import { SuccessIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/SuccessIcon/successIcon";
import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { matchers } from "@emotion/jest";
import { describe, expect, it } from "@jest/globals";
import { type CellContext } from "@tanstack/react-table";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { type ElementType } from "react";

expect.extend(matchers);

/**
 * Renders the validation summary cell for the given error count.
 * @param errorCount - Entry sheet error count.
 */
function renderCell(errorCount: number): void {
  const props = {
    getValue: () => ({
      atlasId: "atlas-id",
      entrySheetValidationId: "validation-id",
      errorCount,
    }),
  } as unknown as CellContext<MetadataEntrySheet, ValidationSummaryCellProps>;
  renderWithTheme(<ValidationSummaryCell {...props} />);
}

/**
 * Returns the SVG path drawn by the given icon, rendered on its own.
 * @param Icon - Icon component.
 * @returns The icon's path data.
 */
function iconPath(Icon: ElementType): string | null {
  const { container } = render(<Icon />);
  return container.querySelector("path")?.getAttribute("d") ?? null;
}

describe("ValidationSummaryCell chip", () => {
  it.each([
    [0, "Valid", "success", PALETTE.SUCCESS_LIGHT, SuccessIcon],
    [1, "1 error", "warning", PALETTE.WARNING_LIGHT, ErrorIcon],
    [3, "3 errors", "error", PALETTE.ALERT_LIGHT, ErrorIcon],
  ])(
    "%i errors give %s with the %s colour, its icon, the status ring and the label font",
    (errorCount, label, color, background, icon) => {
      renderCell(errorCount);
      const chip = getChip(label);
      expect(chip).toHaveClass(
        `MuiChip-color${color[0].toUpperCase()}${color.slice(1)}`,
      );
      expect(chip).toHaveStyle({
        backgroundColor: background,
        boxShadow: `0 0 0 2px ${PALETTE.COMMON_WHITE}`,
      });
      expect(chip).toHaveStyleRule("font", FONT.BODY_SMALL_500, {
        target: ".MuiChip-label",
      });
      expect(chip.querySelector(".MuiChip-icon path")?.getAttribute("d")).toBe(
        iconPath(icon),
      );
    },
  );
});
