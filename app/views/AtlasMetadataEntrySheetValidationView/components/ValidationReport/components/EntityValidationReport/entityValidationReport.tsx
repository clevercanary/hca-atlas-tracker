import { buildSheetsUrl } from "@/app/utils/google-sheets";
import { Alert } from "@/app/views/AtlasMetadataEntrySheetValidationView/components/ValidationReport/components/Alert/alert";
import {
  COLUMN_KEY,
  MAX_REPORTS_TO_DISPLAY,
} from "@/app/views/AtlasMetadataEntrySheetValidationView/components/ValidationReport/constants";
import { type SiteConfig } from "@/site-config/common/entities";
import { OpenInNewIcon } from "@databiosphere/findable-ui/lib/components/common/CustomIcon/components/OpenInNewIcon/openInNewIcon";
import {
  ANCHOR_TARGET,
  REL_ATTRIBUTE,
} from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { BUTTON_PROPS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/constants";
import { BUTTON_PRESETS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/presets";
import { useConfig } from "@databiosphere/findable-ui/lib/hooks/useConfig";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Button, Divider, Typography } from "@mui/material";
import { Fragment, type JSX, useMemo, useState } from "react";
import { ENTITY_NAME, STACK_PROPS } from "./constants";
import { type Props } from "./entities";
import {
  StyledFluidPaper,
  StyledStack,
  StyledTypography,
} from "./entityValidationReport.styles";
import { getEntityReportCount } from "./utils";

export const EntityValidationReport = ({
  columnValidationReports,
  entityType,
  entrySheetId,
}: Props): JSX.Element => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    [COLUMN_KEY.OTHER]: true, // "other" column is expanded by default
  });
  const entityCount = useMemo(
    () => getEntityReportCount(columnValidationReports),
    [columnValidationReports],
  );
  const { config } = useConfig();
  const { portalURL } = config as SiteConfig;
  const metadataUrl = `${portalURL}/metadata/tier-1`;
  return (
    <StyledFluidPaper elevation={0}>
      <StyledTypography
        component="h3"
        variant={TYPOGRAPHY_PROPS.VARIANT.BODY_500}
      >
        {ENTITY_NAME[entityType]} ({entityCount})
      </StyledTypography>
      <StyledStack {...STACK_PROPS}>
        {[...columnValidationReports.entries()].map(
          ([column, validationReports], j) => {
            const isExpanded = expanded[column];
            const reports = isExpanded
              ? validationReports
              : validationReports.slice(0, MAX_REPORTS_TO_DISPLAY);
            const reportCount = validationReports.length;
            return (
              <Fragment key={column}>
                {j > 0 && <Divider />}
                <Typography
                  component="div"
                  gutterBottom
                  variant={TYPOGRAPHY_PROPS.VARIANT.BODY_500}
                >
                  {column === COLUMN_KEY.OTHER ? "Other errors" : column} (
                  {reportCount})
                </Typography>
                {reports.map((report, k) => (
                  <Alert
                    key={k}
                    action={
                      <Button
                        color={BUTTON_PROPS.COLOR.INHERIT}
                        endIcon={<OpenInNewIcon />}
                        onClick={() => {
                          window.open(
                            buildSheetsUrl(
                              entrySheetId,
                              report.worksheet_id,
                              report.cell,
                              report.row,
                            ),
                            ANCHOR_TARGET.BLANK,
                            REL_ATTRIBUTE.NO_OPENER_NO_REFERRER,
                          );
                        }}
                        variant={BUTTON_PROPS.VARIANT.TEXT}
                      >
                        Open
                      </Button>
                    }
                    metadataUrl={metadataUrl}
                    validationReport={report}
                  />
                ))}
                {column !== COLUMN_KEY.OTHER &&
                  reportCount > MAX_REPORTS_TO_DISPLAY && (
                    <Button
                      {...BUTTON_PRESETS.PRIMARY_TEXT}
                      onClick={() =>
                        setExpanded((e) => ({ ...e, [column]: !isExpanded }))
                      }
                    >
                      Show {isExpanded ? "less" : "more"}
                    </Button>
                  )}
              </Fragment>
            );
          },
        )}
      </StyledStack>
    </StyledFluidPaper>
  );
};
