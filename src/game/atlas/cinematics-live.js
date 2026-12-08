// @ts-nocheck
import { cinematics as base } from "./cinematics.js";
import { genesisScript } from "./genesis-script.js";
import { directGenesis } from "./genesis-director.js";
// The existing MP4 files and original manifests remain on disk for archival/replacement purposes.
// Kagami D-01: C08 is a memory whose date relative to the download is unconfirmed, but its stills show
// Samira-associated lime circuitry. Until Myke rules on chronology, grade those shots as a desaturated memory
// (assets untouched; delete the id from MEMORY_GRADE to restore full colour).
export const MEMORY_GRADE=new Set(['C08']);
export const cinematics=directGenesis(base,genesisScript).map(scene=>MEMORY_GRADE.has(scene.id)?{...scene,shots:scene.shots.map(shot=>({...shot,tone:'memory'}))}:scene);
