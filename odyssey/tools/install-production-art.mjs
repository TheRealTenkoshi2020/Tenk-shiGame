#!/usr/bin/env node
import {readFileSync,writeFileSync,existsSync,mkdirSync,copyFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,join,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {validateArtPack} from '../game/src/art-contract.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),game=join(root,'game');
const dir=process.argv[2];if(!dir)throw Error('Usage: node tools/install-production-art.mjs /path/to/extracted-pack [--apply]');
const packRoot=realpathSync(dir),read=p=>JSON.parse(readFileSync(p,'utf8'));
const incoming=read(join(packRoot,'production-art.json')),manifestPath=join(game,'src/production-art.json'),current=read(manifestPath),levels=read(join(game,'src/campaign.json'));
const merged={version:1,rooms:{...current.rooms,...incoming.rooms},characters:{...current.characters,...incoming.characters}};
const errors=validateArtPack(merged,levels);if(errors.length)throw Error(errors.join('\n'));
const assets=new Set();for(const r of Object.values(incoming.rooms||{})){for(const l of r.layers){assets.add(l.path);for(const p of l.frames||[])assets.add(p)}if(r.surfaces){assets.add(r.surfaces.floor);assets.add(r.surfaces.platform)}}for(const c of Object.values(incoming.characters||{}))for(const clip of Object.values(c.clips))for(const p of clip.frames)assets.add(p);
if(!assets.size)throw Error('Empty asset pack');
const sha=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const checks=read(join(packRoot,'asset-checksums.json'));for(const p of assets){const from=realpathSync(join(packRoot,p));if(!from.startsWith(packRoot+sep))throw Error('Outside package: '+p);if(sha(from)!==checks[p])throw Error('Hash mismatch: '+p);const to=join(game,p);if(existsSync(to)&&sha(to)!==checks[p])throw Error('Refuse to overwrite differing asset: '+p)}
if(process.argv.includes('--apply')){for(const p of assets){const to=join(game,p);mkdirSync(dirname(to),{recursive:true});if(!existsSync(to))copyFileSync(join(packRoot,p),to)}writeFileSync(manifestPath,JSON.stringify(merged,null,2)+'\n');console.log('Installed '+assets.size+' artwork files. Review actual game before approval.')}else console.log('Validated '+assets.size+' artwork files. Run again with --apply to integrate locally.');
