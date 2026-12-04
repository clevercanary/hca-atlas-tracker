import { type ControllerViewBuilder } from "@/app/components/common/Form/components/Controllers/common/entities";
import { getInputProps } from "@/app/components/common/Form/components/Input/utils";
import { type Chip } from "@/app/components/Form/components/Input/inputComponent/Chip/chip";
import { type Props as ChipProps } from "@/app/components/Form/components/Input/inputComponent/Chip/types";
import { describe, expect, it, jest } from "@jest/globals";

const VIEW_PROPS: ChipProps["viewProps"] = { color: "info", label: "Draft" };

describe("getInputProps", () => {
  it("returns the view builder's props for a value", () => {
    const viewBuilder = jest.fn<ControllerViewBuilder<typeof Chip>>(
      () => VIEW_PROPS,
    );
    expect(getInputProps<typeof Chip>("UNPUBLISHED", viewBuilder)).toEqual({
      viewProps: VIEW_PROPS,
    });
    expect(viewBuilder).toHaveBeenCalledWith("UNPUBLISHED");
  });

  it("does not call the view builder before the form has a value", () => {
    const viewBuilder = jest.fn<ControllerViewBuilder<typeof Chip>>(
      () => VIEW_PROPS,
    );
    expect(getInputProps<typeof Chip>(undefined, viewBuilder)).toEqual({
      spellCheck: false,
    });
    expect(viewBuilder).not.toHaveBeenCalled();
  });

  it("returns default input props when the view builder returns none", () => {
    const viewBuilder = jest.fn<ControllerViewBuilder<typeof Chip>>(
      () => undefined,
    );
    expect(getInputProps<typeof Chip>("2026-01-01", viewBuilder)).toEqual({
      spellCheck: false,
    });
  });
});
