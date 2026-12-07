import { IconStatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/IconStatusChip/iconStatusChip";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import styled from "@emotion/styled";

// The icon takes the chip's text colour, so it turns amber with the label. `&&` outranks the blocked chip's own
// colours whatever order they are applied in.
export const MinorErrorChip = styled(IconStatusChip)`
  && {
    background-color: ${PALETTE.WARNING_LIGHT};
    color: ${PALETTE.WARNING_MAIN};
  }
`;
