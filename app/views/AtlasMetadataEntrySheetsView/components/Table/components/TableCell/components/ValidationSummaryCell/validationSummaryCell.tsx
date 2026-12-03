import { ROUTE } from "@/app/routes/constants";
import { type MetadataEntrySheet } from "@/app/views/AtlasMetadataEntrySheetsView/entities";
import { Grid, Link as MLink } from "@mui/material";
import { type CellContext } from "@tanstack/react-table";
import Link from "next/link";
import { type JSX } from "react";
import { ValidationSummaryChip } from "./components/ValidationSummaryChip/validationSummaryChip.styles";
import { type ValidationSummaryCellProps } from "./types";
import {
  getErrorCountColor,
  getErrorCountIcon,
  getErrorCountLabel,
} from "./utils";

export const ValidationSummaryCell = ({
  getValue,
}: CellContext<
  MetadataEntrySheet,
  ValidationSummaryCellProps
>): JSX.Element | null => {
  const { atlasId, entrySheetValidationId, errorCount } = getValue();
  return (
    <Grid container direction="column" gap={1}>
      <ValidationSummaryChip
        color={getErrorCountColor(errorCount)}
        icon={getErrorCountIcon(errorCount)}
        label={getErrorCountLabel(errorCount)}
      />
      {errorCount > 0 && (
        <MLink
          component={Link}
          href={{
            pathname: ROUTE.METADATA_ENTRY_SHEET,
            query: { atlasId, entrySheetValidationId },
          }}
        >
          View Report
        </MLink>
      )}
    </Grid>
  );
};
