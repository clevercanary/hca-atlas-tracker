import { TEST_THEME } from "@/testing/theme";
import { ThemeProvider } from "@mui/material";
import { render, type RenderResult, screen } from "@testing-library/react";
import { type ReactNode } from "react";

/**
 * Returns the root element of the chip with the given label.
 * @param label - Chip label.
 * @returns Chip root element.
 */
export function getChip(label: string): HTMLElement {
  const chip = screen.getByText(label).closest(".MuiChip-root");
  if (!(chip instanceof HTMLElement)) {
    throw new Error(`No chip labelled "${label}".`);
  }
  return chip;
}

/**
 * Renders the element inside the test theme.
 * @param element - Element to render.
 * @returns Render result.
 */
export function renderWithTheme(element: ReactNode): RenderResult {
  return render(<ThemeProvider theme={TEST_THEME}>{element}</ThemeProvider>);
}
