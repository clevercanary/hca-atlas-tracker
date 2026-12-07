import { METADATA_ENTRY_ICON_STATUS_CHIP_PROPS } from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/components/MetadataEntryIconStatusChip/constants";
import { type ValidationSummaryCellProps } from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/types";
import {
  getErrorCountLabel,
  getErrorCountStatus,
} from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/utils";
import { ValidationSummaryCell } from "@/app/views/AtlasMetadataEntrySheetsView/components/Table/components/TableCell/components/ValidationSummaryCell/validationSummaryCell";
import { type MetadataEntrySheet } from "@/app/views/AtlasMetadataEntrySheetsView/entities";
import { getChip, renderWithTheme } from "@/testing/chips";
import { ErrorIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/ErrorIcon/errorIcon";
import { SuccessIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/SuccessIcon/successIcon";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { matchers } from "@emotion/jest";
import { describe, expect, it } from "@jest/globals";
import { type CellContext } from "@tanstack/react-table";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { type ElementType } from "react";

expect.extend(matchers);

const { STATUS } = METADATA_ENTRY_ICON_STATUS_CHIP_PROPS;

// The chip root's own rules: its class alone, or doubled (`&&`), as the minor error chip's colours are.
const CHIP_ROOT = /^\.(css-[\w-]+)(\.\1)?$/;

/**
 * Returns the SVG path drawn by the given icon, rendered on its own.
 * @param Icon - Icon component.
 * @returns The icon's path data.
 */
function iconPath(Icon: ElementType): string | null {
  const { container } = render(<Icon />);
  return container.querySelector("path")?.getAttribute("d") ?? null;
}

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

describe("ValidationSummaryCell chip", () => {
  it.each([
    [0, STATUS.DONE, "Valid"],
    [1, STATUS.MINOR_ERROR, "1 error"],
    [3, STATUS.BLOCKED, "3 errors"],
  ])(
    "%i errors give the %s status and the label %s",
    (errorCount, status, label) => {
      expect(getErrorCountStatus(errorCount)).toBe(status);
      expect(getErrorCountLabel(errorCount)).toBe(label);
    },
  );

  it.each([
    [
      0,
      "Valid",
      "Done: Valid",
      PALETTE.SUCCESS_LIGHT,
      PALETTE.SUCCESS_MAIN,
      SuccessIcon,
    ],
    [
      1,
      "1 error",
      "Blocked: 1 error",
      PALETTE.WARNING_LIGHT,
      PALETTE.WARNING_MAIN,
      ErrorIcon,
    ],
    [
      3,
      "3 errors",
      "Blocked: 3 errors",
      PALETTE.ALERT_LIGHT,
      PALETTE.ALERT_MAIN,
      ErrorIcon,
    ],
  ])(
    "%i errors render the chip's status name, colours and icon",
    (errorCount, label, text, background, color, icon) => {
      renderCell(errorCount);
      const chip = getChip(label);
      expect(chip).toHaveTextContent(text);
      expect(chip).toHaveStyleRule("background-color", background, {
        target: CHIP_ROOT,
      });
      expect(chip).toHaveStyleRule("color", color, { target: CHIP_ROOT });
      expect(chip.querySelector(".MuiChip-icon path")?.getAttribute("d")).toBe(
        iconPath(icon),
      );
    },
  );

  it("1 error's colours use the doubled class, so they outrank the blocked chip's", () => {
    renderCell(1);
    const chip = getChip("1 error");
    const doubled = { target: /^\.(css-[\w-]+)\.\1$/ };
    expect(chip).toHaveStyleRule(
      "background-color",
      PALETTE.WARNING_LIGHT,
      doubled,
    );
    expect(chip).toHaveStyleRule("color", PALETTE.WARNING_MAIN, doubled);
  });
});
