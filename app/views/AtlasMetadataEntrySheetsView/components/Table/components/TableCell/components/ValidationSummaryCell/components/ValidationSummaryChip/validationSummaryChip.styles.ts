import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import styled from "@emotion/styled";
import { Chip } from "@mui/material";

// The status look findable-ui's removed `status` chip variant drew: a white ring and a medium-weight label. The theme's
// small size and success, warning and error colours give the height, padding and colours.
export const ValidationSummaryChip = styled(Chip)`
  box-shadow: 0 0 0 2px ${PALETTE.COMMON_WHITE};
  max-width: fit-content;
  min-width: 0;

  .MuiChip-label {
    font: ${FONT.BODY_SMALL_500};
  }
`;
