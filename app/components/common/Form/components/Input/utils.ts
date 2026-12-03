import {
  type ControllerViewBuilder,
  type ViewPropsOf,
} from "@/app/components/common/Form/components/Controllers/common/entities";
import { type InputBaseComponentProps } from "@mui/material";
import { type ElementType } from "react";

/**
 * Resolve the input component to render. The convention is:
 * `inputComponent` is used only when there are `viewProps` to feed it — i.e.,
 * when a `viewBuilder` was provided and returned defined props. Otherwise
 * (no `viewBuilder`, or `viewBuilder` returned undefined), `inputComponent` is
 * suppressed and the field falls back to MUI's default text input.
 *
 * This means a static `inputComponent` without a paired `viewBuilder` is
 * intentionally unsupported — pair them in the controller config.
 * @param inputComponent - Configured input component.
 * @param inputProps - Props returned by `getInputProps`.
 * @returns Effective input component, or undefined to fall back to default rendering.
 */
export function getInputComponent(
  inputComponent: ElementType<InputBaseComponentProps> | undefined,
  inputProps: InputBaseComponentProps & { viewProps?: unknown },
): ElementType<InputBaseComponentProps> | undefined {
  return inputProps.viewProps === undefined ? undefined : inputComponent;
}

/**
 * Get props for the input component.
 * Mui InputBaseComponentProps accommodates arbitrary additional props coming from the `inputProps` prop.
 * When `viewBuilder` is set but returns undefined, the result omits `viewProps`
 * entirely so the default `<input>` element doesn't receive an unknown DOM prop.
 * The `viewBuilder` is not called while `value` is undefined: a form's values
 * arrive after its entity loads, so the field renders empty until then.
 * @param value - Input value.
 * @param viewBuilder - View builder for the input component.
 * @returns Props for the input component.
 */
export function getInputProps<C extends ElementType = "input">(
  value: unknown,
  viewBuilder?: ControllerViewBuilder<C>,
): InputBaseComponentProps & { viewProps?: ViewPropsOf<C> } {
  if (viewBuilder && value !== undefined) {
    const viewProps = viewBuilder(value);
    if (viewProps !== undefined) return { viewProps };
  }
  return { spellCheck: false };
}
