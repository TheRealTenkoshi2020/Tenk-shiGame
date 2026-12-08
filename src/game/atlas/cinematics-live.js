// @ts-nocheck
import { cinematics as base } from "./cinematics.js";
import { genesisScript } from "./genesis-script.js";
import { directGenesis } from "./genesis-director.js";
// The existing MP4 files and original manifests remain on disk for archival/replacement purposes.
export const cinematics=directGenesis(base,genesisScript);
