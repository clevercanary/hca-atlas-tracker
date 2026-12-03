import { getAtlasPublishStatusChipProps } from "@/app/viewModelBuilders/catalog/hca-atlas-tracker/common/viewModelBuilders";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { type JSX } from "react";

export interface AtlasPublishStatusProps {
  publishedAt: string | null;
}

export const AtlasPublishStatus = ({
  publishedAt,
}: AtlasPublishStatusProps): JSX.Element => {
  return <StatusChip {...getAtlasPublishStatusChipProps(publishedAt)} />;
};
