import { BADGE_VARIANT } from "@/app/views/AtlasStatusView/components/StatusDashboard/types";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Stack, Typography } from "@mui/material";
import { type JSX } from "react";
import { MetricRow } from "./components/MetricRow/metricRow";
import { BADGE_STATUS, SECTION_STATUS_CONFIG } from "./constants";
import {
  StyledFluidPaper,
  StyledHeadingStack,
  StyledIconStatusChip,
  StyledProgress,
  StyledStack,
  StyledStatusChip,
} from "./metricCard.styles";
import { type Props } from "./types";

export const MetricCard = ({ card }: Props): JSX.Element => {
  return (
    <StyledFluidPaper elevation={0}>
      <StyledStack>
        <Stack>
          <Typography
            color={TYPOGRAPHY_PROPS.COLOR.INK_MAIN}
            variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_XSMALL}
          >
            {card.title}
          </Typography>
          <Typography
            color={TYPOGRAPHY_PROPS.COLOR.INK_MAIN}
            variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_LARGE}
          >
            {card.total}
          </Typography>
        </Stack>
        <StyledProgress
          color="primary"
          value={card.progress}
          variant="determinate"
        />
        {card.badge &&
          (card.badge.variant === BADGE_VARIANT.DEFAULT ? (
            <StyledStatusChip
              color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
              label={card.badge.label}
            />
          ) : (
            <StyledIconStatusChip
              label={card.badge.label}
              status={BADGE_STATUS[card.badge.variant]}
            />
          ))}
      </StyledStack>
      {card.sections.map((section) => {
        const statusConfig = SECTION_STATUS_CONFIG[section.status];
        return (
          <StyledStack key={section.heading}>
            <StyledHeadingStack>
              <Typography
                color={TYPOGRAPHY_PROPS.COLOR.INK_MAIN}
                variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_500}
              >
                {section.heading}
              </Typography>
              <statusConfig.Icon sx={{ color: statusConfig.color }} />
            </StyledHeadingStack>
            {section.rows?.map((row) => (
              <MetricRow key={row.label} row={row} />
            ))}
          </StyledStack>
        );
      })}
    </StyledFluidPaper>
  );
};
