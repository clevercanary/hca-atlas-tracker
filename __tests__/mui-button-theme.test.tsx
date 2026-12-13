import { getButton } from "@/testing/buttons";
import { renderWithTheme } from "@/testing/chips";
import { TEST_THEME } from "@/testing/theme";
import { BUTTON_PROPS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/constants";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { describe, expect, it } from "@jest/globals";
import { Button } from "@mui/material";
import "@testing-library/jest-dom";

describe("MuiButton theme", () => {
  it("keeps findable-ui's contained primary button style", () => {
    renderWithTheme(
      <Button
        color={BUTTON_PROPS.COLOR.PRIMARY}
        variant={BUTTON_PROPS.VARIANT.CONTAINED}
      >
        Save
      </Button>,
    );
    expect(getButton("Save")).toHaveStyle({
      backgroundColor: PALETTE.PRIMARY_MAIN,
      color: PALETTE.COMMON_WHITE,
    });
  });

  it("draws a contained error button with the alert background and white text", () => {
    renderWithTheme(
      <Button
        color={BUTTON_PROPS.COLOR.ERROR}
        variant={BUTTON_PROPS.VARIANT.CONTAINED}
      >
        Delete
      </Button>,
    );
    expect(getButton("Delete")).toHaveStyle({
      backgroundColor: TEST_THEME.palette.alert.main,
      color: TEST_THEME.palette.common.white,
    });
  });

  it("pads small contained and outlined buttons 8px by 16px", () => {
    renderWithTheme(
      <>
        <Button
          size={BUTTON_PROPS.SIZE.SMALL}
          variant={BUTTON_PROPS.VARIANT.CONTAINED}
        >
          Save
        </Button>
        <Button
          size={BUTTON_PROPS.SIZE.SMALL}
          variant={BUTTON_PROPS.VARIANT.OUTLINED}
        >
          Discard
        </Button>
      </>,
    );
    expect(getButton("Save")).toHaveStyle({
      padding: "8px 16px",
    });
    expect(getButton("Discard")).toHaveStyle({
      padding: "8px 16px",
    });
  });
});
