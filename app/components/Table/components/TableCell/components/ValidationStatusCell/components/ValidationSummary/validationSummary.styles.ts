import { Stack, styled } from "@mui/material";

export const StyledStack = styled(Stack)`
  a {
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-decoration-skip-ink: none;
    text-underline-position: from-font;
  }
`;

export const StyledInnerStack = styled(Stack)`
  align-items: center;
`;
