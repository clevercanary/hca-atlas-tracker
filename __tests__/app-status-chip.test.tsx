import { AppStatusChip } from "@/app/components/common/AppStatusChip/appStatusChip";
import { APP_STATUS_CHIP_PROPS } from "@/app/components/common/AppStatusChip/constants";
import { getChip, renderWithTheme } from "@/testing/chips";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { createRef } from "react";

describe("AppStatusChip", () => {
  it("draws successDark with a dark green background and light green text", () => {
    renderWithTheme(
      <AppStatusChip
        color={APP_STATUS_CHIP_PROPS.COLOR.SUCCESS_DARK}
        label="Published"
      />,
    );
    expect(getChip("Published")).toHaveStyle({
      backgroundColor: PALETTE.SUCCESS_DARK,
      color: PALETTE.SUCCESS_LIGHT,
    });
  });

  it("draws a StatusChip colour with StatusChip's colours", () => {
    renderWithTheme(
      <AppStatusChip
        color={APP_STATUS_CHIP_PROPS.COLOR.SUCCESS}
        label="CAP Ready"
      />,
    );
    expect(getChip("CAP Ready")).toHaveStyle({
      backgroundColor: PALETTE.SUCCESS_LIGHT,
      color: PALETTE.SUCCESS_MAIN,
    });
  });

  it("passes its ref to the chip's root", () => {
    const ref = createRef<HTMLDivElement>();
    renderWithTheme(
      <AppStatusChip
        color={APP_STATUS_CHIP_PROPS.COLOR.SUCCESS_DARK}
        label="Published"
        ref={ref}
      />,
    );
    expect(ref.current).toBe(getChip("Published"));
  });
});
