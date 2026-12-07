// @ts-nocheck
// Owner canon: Samira is not present until code from Ayame's computer is downloaded.
export const DOWNLOAD_LEVEL=3, FIRST_CONTACT_LEVEL=4, FIRST_BONDED_LEVEL=5;
export function canLoadLevel(index,j){return index<FIRST_CONTACT_LEVEL||index===FIRST_CONTACT_LEVEL&&j.codeDownloaded===true||index>=FIRST_BONDED_LEVEL&&j.codeDownloaded===true&&j.samiraBonded===true}
export function bondedForLevel(index,j){return index>=FIRST_BONDED_LEVEL&&j.codeDownloaded===true&&j.samiraBonded===true}
export function downloadCode(j){j.codeDownloaded=true;}
export function acceptBond(j){if(j.codeDownloaded!==true)return false;j.samiraBonded=true;return true;}
export function resetBond(j){j.codeDownloaded=false;j.samiraBonded=false;}
export function resumeLevel(index,j){return canLoadLevel(index,j)?index:j.codeDownloaded===true?FIRST_CONTACT_LEVEL:DOWNLOAD_LEVEL;}
export function normalizeBond(j){j.codeDownloaded=j.codeDownloaded===true;j.samiraBonded=j.codeDownloaded&&j.samiraBonded===true;if(!j.codeDownloaded){j.seen=j.seen.filter(id=>id!=='C06'&&id!=='C07');if(j.pending==='C06'||j.pending==='C07')j.pending=null;}else if(!j.samiraBonded){j.seen=j.seen.filter(id=>id!=='C07');}return j;}
