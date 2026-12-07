import { ROUTE } from "@/app/routes/constants";
import { type MetadataEntrySheet } from "@/app/views/AtlasMetadataEntrySheetsView/entities";
import { Grid, Link as MLink } from "@mui/material";
import { type CellContext } from "@tanstack/react-table";
import Link from "next/link";
import { type JSX } from "react";
import { MetadataEntryIconStatusChip } from "./components/MetadataEntryIconStatusChip/metadataEntryIconStatusChip";
import { type ValidationSummaryCellProps } from "./types";
import { getErrorCountLabel, getErrorCountStatus } from "./utils";

export const ValidationSummaryCell = ({
  getValue,
}: CellContext<
  MetadataEntrySheet,
  ValidationSummaryCellProps
>): JSX.Element | null => {
  const { atlasId, entrySheetValidationId, errorCount } = getValue();
  return (
    <Grid container direction="column" gap={1}>
      <MetadataEntryIconStatusChip
        label={getErrorCountLabel(errorCount)}
        status={getErrorCountStatus(errorCount)}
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
