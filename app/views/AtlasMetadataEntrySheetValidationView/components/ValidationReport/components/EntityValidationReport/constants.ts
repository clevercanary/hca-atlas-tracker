import { type EntityType } from "@/app/views/AtlasMetadataEntrySheetValidationView/components/ValidationReport/entities";
import { type StackProps } from "@mui/material";

export const ENTITY_NAME: Record<EntityType | "entrySheet", string> = {
  dataset: "Datasets",
  donor: "Donors",
  entrySheet: "Entry Sheet",
  sample: "Samples",
};

export const STACK_PROPS: StackProps = {
  spacing: 2,
  useFlexGap: true,
};
