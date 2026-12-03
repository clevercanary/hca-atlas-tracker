import { mergeAppTheme } from "@/app/theme/theme";
import { createAppTheme } from "@databiosphere/findable-ui/lib/theme/theme";

/**
 * App theme for rendering components in tests.
 */
export const TEST_THEME = mergeAppTheme(createAppTheme());
