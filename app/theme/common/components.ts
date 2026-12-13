import { COLOR_MIXES as APP_COLOR_MIXES } from "@/app/styles/common/constants/colorMixes";
import { BUTTON_PROPS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/constants";
import { BUTTON_VARIANTS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/theme";
import { COLOR_MIXES } from "@databiosphere/findable-ui/lib/styles/common/constants/colorMixes";
import { type Components, type Theme } from "@mui/material";

const ERROR_HOVER_COLOR = "#901C13";
const ERROR_SHADOW = `0 1px 0 0 ${COLOR_MIXES.COMMON_BLACK_08}, inset 0 -1px 0 0 ${APP_COLOR_MIXES.COMMON_BLACK_20}`;
const SIZE_SMALL_STYLE = { padding: "8px 16px" };

/**
 * MuiButton Component
 * MUI's theme merge replaces arrays, so the app's variants follow findable-ui's `BUTTON_VARIANTS`.
 * @param theme - Theme.
 * @returns MuiButton component theme styles.
 */
export const MuiButton = (theme: Theme): Components<Theme>["MuiButton"] => {
  return {
    styleOverrides: {
      root: {
        variants: [
          ...BUTTON_VARIANTS,
          {
            props: {
              color: BUTTON_PROPS.COLOR.ERROR,
              variant: BUTTON_PROPS.VARIANT.CONTAINED,
            },
            style: {
              backgroundColor: theme.palette.alert.main,
              boxShadow: ERROR_SHADOW,
              color: theme.palette.common.white,
              // eslint-disable-next-line sort-keys -- disabling key order for readability
              "&:hover": {
                backgroundColor: ERROR_HOVER_COLOR,
                boxShadow: ERROR_SHADOW,
              },
              // eslint-disable-next-line sort-keys -- disabling key order for readability
              "&:active": {
                backgroundColor: ERROR_HOVER_COLOR,
                boxShadow: "none",
              },
              // eslint-disable-next-line sort-keys -- disabling key order for readability
              "&.Mui-disabled": {
                backgroundColor: theme.palette.alert.main,
                boxShadow: ERROR_SHADOW,
                color: theme.palette.common.white,
                opacity: 0.5,
              },
            },
          },
          {
            props: {
              size: BUTTON_PROPS.SIZE.SMALL,
              variant: BUTTON_PROPS.VARIANT.CONTAINED,
            },
            style: SIZE_SMALL_STYLE,
          },
          {
            props: {
              size: BUTTON_PROPS.SIZE.SMALL,
              variant: BUTTON_PROPS.VARIANT.OUTLINED,
            },
            style: SIZE_SMALL_STYLE,
          },
        ],
      },
    },
  };
};
