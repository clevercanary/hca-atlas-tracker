import { KeyValueCell } from "@/app/components/Table/components/TableCell/components/KeyValueCell/keyValueCell";
import { renderWithTheme } from "@/testing/chips";
import { type KeyValuePairsProps } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/keyValuePairs";
import { describe, expect, it } from "@jest/globals";
import { type CellContext } from "@tanstack/react-table";
import "@testing-library/jest-dom";
import { screen } from "@testing-library/react";

// MUI 9 writes a spacing of 1 as the theme's `--spacing` variable.
const SPACING_1 = "var(--spacing)";

const KEY_VALUE_PAIRS: KeyValuePairsProps["keyValuePairs"] = new Map([
  ["Datasets:", 3],
  ["Donors:", 11],
]);

/**
 * Renders a key-value cell for the test key-value pairs.
 * @returns Container of the rendered cell.
 */
function renderKeyValueCell(): HTMLElement {
  const cellContext = {
    getValue: (): KeyValuePairsProps => ({ keyValuePairs: KEY_VALUE_PAIRS }),
  } as unknown as CellContext<unknown, KeyValuePairsProps>;
  return renderWithTheme(<KeyValueCell {...cellContext} />).container;
}

/**
 * Returns the row element around the given key and its value.
 * @param key - Key text.
 * @returns Row element.
 */
function getRow(key: string): HTMLElement {
  const row = screen.getByText(key).parentElement;
  if (!row) throw new Error(`No row for key "${key}".`);
  return row;
}

describe("KeyValueCell", () => {
  it("draws each key beside its value, in a wrapping row", () => {
    renderKeyValueCell();
    const row = getRow("Datasets:");
    expect(row).toContainElement(screen.getByText("3"));
    expect(row).toHaveStyle({
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: SPACING_1,
    });
  });

  it("stacks the rows in a column with a gap", () => {
    renderKeyValueCell();
    const rows = getRow("Datasets:").parentElement;
    expect(rows).toContainElement(getRow("Donors:"));
    expect(rows).toHaveStyle({
      display: "flex",
      flexDirection: "column",
      gap: SPACING_1,
    });
  });

  it("doesn't put a keyValue attribute in the DOM", () => {
    const container = renderKeyValueCell();
    expect(container.querySelector("[keyvalue]")).toBeNull();
  });
});
