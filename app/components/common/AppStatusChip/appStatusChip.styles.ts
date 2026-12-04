import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import styled from "@emotion/styled";

export const SuccessDarkChip = styled(StatusChip)`
  background-color: ${PALETTE.SUCCESS_DARK};
  color: ${PALETTE.SUCCESS_LIGHT};
`;
