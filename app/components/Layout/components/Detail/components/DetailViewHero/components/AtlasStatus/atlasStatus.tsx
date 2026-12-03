import { type ATLAS_STATUS } from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { getAtlasStatusChipProps } from "@/app/viewModelBuilders/catalog/hca-atlas-tracker/common/viewModelBuilders";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { type JSX } from "react";

export interface AtlasStatusProps {
  atlasStatus: ATLAS_STATUS;
}

export const AtlasStatus = ({
  atlasStatus,
}: AtlasStatusProps): JSX.Element | null => {
  return <StatusChip {...getAtlasStatusChipProps(atlasStatus)} />;
};
