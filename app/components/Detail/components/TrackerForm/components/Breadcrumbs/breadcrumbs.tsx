import { type FormAction } from "@/app/hooks/useFormManager/common/entities";
import { navigateToRoute } from "@/app/hooks/useFormManager/common/utils";
import { type RouteValue } from "@/app/routes/entities";
import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import {
  Breadcrumbs as MBreadcrumbs,
  Link as MLink,
  Typography as MTypography,
} from "@mui/material";
import { type JSX, type ReactNode } from "react";

export interface Breadcrumb {
  path: string;
  route?: RouteValue;
  text: ReactNode;
}

export interface BreadcrumbsProps {
  breadcrumbs: Breadcrumb[];
  onNavigate?: FormAction["onNavigate"];
}

export const Breadcrumbs = ({
  breadcrumbs,
  onNavigate = navigateToRoute,
}: BreadcrumbsProps): JSX.Element => {
  return (
    <MBreadcrumbs
      separator={
        <ChevronRightRoundedIcon fontSize={SVG_ICON_PROPS.FONT_SIZE.XXSMALL} />
      }
    >
      {breadcrumbs.map(({ path, route, text }, b) =>
        path ? (
          <MLink
            key={b}
            onClick={(): void => onNavigate(path, route)}
            sx={{ cursor: "pointer" }}
          >
            {text}
          </MLink>
        ) : (
          <MTypography
            key={b}
            noWrap
            sx={{
              maxWidth: 180,
            }}
          >
            {text}
          </MTypography>
        ),
      )}
    </MBreadcrumbs>
  );
};
