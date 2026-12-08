// @ts-nocheck
import { cinematics as base } from "./cinematics.js";
import { mergeGenesis } from "./genesis-adapter.js";
import { genesisScript } from "./genesis-script.js";
import { genesisReady } from "./genesis-ready.js";

export const cinematics = mergeGenesis(base, genesisScript, genesisReady);
