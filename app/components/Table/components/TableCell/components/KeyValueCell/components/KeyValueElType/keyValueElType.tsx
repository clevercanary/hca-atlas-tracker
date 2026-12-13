import {
  KeyValueElType as DXKeyValueElType,
  type KeyValueElTypeProps,
} from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/components/KeyValueElType/keyValueElType";
import { type JSX } from "react";
import { BOX_SX } from "./constants";

export const KeyValueElType = (props: KeyValueElTypeProps): JSX.Element => {
  return <DXKeyValueElType {...props} boxSx={BOX_SX} />;
};
