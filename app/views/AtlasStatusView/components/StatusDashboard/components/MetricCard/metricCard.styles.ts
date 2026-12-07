import { FluidPaper } from "@databiosphere/findable-ui/lib/components/common/Paper/components/FluidPaper/fluidPaper";
import { sectionPadding } from "@databiosphere/findable-ui/lib/components/common/Section/section.styles";
import { IconStatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/iconStatusChip";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { LinearProgress, Stack } from "@mui/material";

export const StyledFluidPaper = styled(FluidPaper)`
  align-self: flex-start;
  width: 100%;
`;

export const StyledStack = styled(Stack)`
  gap: 12px;
  ${sectionPadding};

  &:not(:last-of-type) {
    border-bottom: 1px solid ${PALETTE.SMOKE_MAIN};
  }
`;

export const StyledProgress = styled(LinearProgress)`
  background-color: ${PALETTE.SMOKE_MAIN};
  border-radius: 100px;

  .MuiLinearProgress-bar {
    border-radius: 100px;
  }
`;

// The badges' labels are regular weight.
const badgeLabel = css`
  .MuiChip-label {
    font: ${FONT.BODY_SMALL_400};
  }
`;

export const StyledIconStatusChip = styled(IconStatusChip)`
  ${badgeLabel};
`;

export const StyledStatusChip = styled(StatusChip)`
  ${badgeLabel};
`;

// Section heading row: heading on the left, rollup status icon on the right
// (aligned with the metric values in the rows below).
export const StyledHeadingStack = styled(Stack)`
  align-items: center;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
  width: 100%;
`;
