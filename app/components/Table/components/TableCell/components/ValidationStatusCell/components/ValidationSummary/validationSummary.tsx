import { FILE_VALIDATOR_NAME_LABEL } from "@/app/apis/catalog/hca-atlas-tracker/common/constants";
import {
  type FileValidatorName,
  type ValidatorSummaryStatus,
} from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { FILE_VALIDATOR_DESCRIPTIONS } from "@/app/apis/catalog/hca-atlas-tracker/common/validatorDescriptions";
import { getRouteURL } from "@/app/common/utils";
import { ValidationStatusChipCell } from "@/app/components/Table/components/TableCell/components/ValidationStatusCell/components/ValidationStatusChipCell/validationStatusChipCell";
import {
  ANCHOR_TARGET,
  REL_ATTRIBUTE,
} from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { Stack, Tooltip } from "@mui/material";
import Link from "next/link";
import { type JSX, type ReactNode } from "react";
import { ValidatorIcon } from "./components/ValidatorIcon/validatorIcon";
import { INNER_STACK_PROPS, STACK_PROPS } from "./constants";
import { type Props } from "./entities";
import { getValidatorCountLabel, getValidators } from "./utils";
import { StyledInnerStack, StyledStack } from "./validationSummary.styles";

export const ValidationSummary = ({
  atlasId,
  backOrigin,
  componentAtlasId,
  reprocessedStatus,
  sourceDatasetId,
  validationErrorMessage,
  validationRoute,
  validationSummary,
}: Props): JSX.Element | null => {
  const validators = getValidators(validationSummary, reprocessedStatus);

  if (validators.length === 0)
    return (
      <ValidationStatusChipCell
        color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
        label="No relevant results"
        errorMessage={validationErrorMessage}
      />
    );

  return (
    <StyledStack {...STACK_PROPS}>
      {validators.map(([key, value]) => {
        const url = getRouteURL(validationRoute, {
          atlasId,
          componentAtlasId,
          sourceDatasetId,
          validatorName: key as FileValidatorName,
        });
        return (
          <Tooltip
            arrow
            disableInteractive={false}
            key={key}
            placement="right"
            title={renderTooltipTitle(key as FileValidatorName, value)}
          >
            <StyledInnerStack {...INNER_STACK_PROPS}>
              <ValidatorIcon status={value} />
              <Link
                as={url}
                href={{ pathname: url, query: { from: backOrigin } }}
                rel={REL_ATTRIBUTE.NO_OPENER}
                target={ANCHOR_TARGET.SELF}
              >
                {FILE_VALIDATOR_NAME_LABEL[key as FileValidatorName]}
              </Link>
            </StyledInnerStack>
          </Tooltip>
        );
      })}
    </StyledStack>
  );
};

/**
 * Renders the tooltip title for a validator entry.
 * @param validatorName - Validator name.
 * @param status - Validator summary status.
 * @returns Tooltip title with description and count label.
 */
function renderTooltipTitle(
  validatorName: FileValidatorName,
  status: ValidatorSummaryStatus,
): ReactNode {
  return (
    <Stack spacing={2} useFlexGap>
      <div>{FILE_VALIDATOR_DESCRIPTIONS[validatorName]}</div>
      <div>{getValidatorCountLabel(status)}</div>
    </Stack>
  );
}
