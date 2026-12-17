// Reads from Figma what cmp.py compares the app with: positions, sizes, colours (light|dark), type, radius, strokes,
// shadows and opacity of each specimen in figma.json. Reads Figma only.
//   node figma-read.mjs script [node ids…]   prints code for the Figma tool `use_figma`; without ids, every
//                                            specimen of figma.json. Send at most about 40 ids in one call.
//   node figma-read.mjs save <result.json>   puts what that code returned into figma.json
// A new specimen needs its id both here and as a key in apps/mobile/src/app/compare/measure.tsx.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), 'figma.json');
const current = JSON.parse(readFileSync(FILE, 'utf8'));

const CODE = String.raw`const r=v=>Math.round(v*10)/10;
const colls=await figma.variables.getLocalVariableCollectionsAsync();const modeCache={};
for(const c of colls)modeCache[c.id]=c;
const hex=(c,o=1)=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')+(((c.a??1)*o)<0.995?'/'+Math.round((c.a??1)*o*100):'');
async function res(id,mode,d=0){const v=await figma.variables.getVariableByIdAsync(id);if(!v)return null;const c=modeCache[v.variableCollectionId]||await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);const m=c.modes.find(x=>x.name.toLowerCase().includes(mode))||c.modes[0];let x=v.valuesByMode[m.modeId];if(x&&x.type==='VARIABLE_ALIAS'&&d<8)return res(x.id,mode,d+1);return x}
async function paint(ps){if(!ps||ps===figma.mixed)return '';const o=[];for(const p of ps.filter(p=>p.visible!==false)){if(p.type!=='SOLID'){o.push(p.type);continue}const b=p.boundVariables?.color;if(b){const l=await res(b.id,'light'),k=await res(b.id,'dark');o.push(hex(l,p.opacity)+'|'+hex(k,p.opacity))}else o.push(hex(p.color,p.opacity)+'!')}return o.join('+')}
const result={},missing=[];
for(const id of ids){const n=await figma.getNodeByIdAsync(id);if(!n){missing.push(id);continue}const b=n.absoluteBoundingBox;let cnt=0;const out=[id+' '+(n.parent.type==='COMPONENT_SET'?n.parent.name+' ':'')+n.name.replace(/\w[\w ()]*=/g,'')];
async function walk(x,d){if(!x.visible||cnt>45)return;const a=x.absoluteBoundingBox;if(!a)return;const f=await paint(x.fills),s=await paint(x.strokes);let l=' '.repeat(d)+x.name.slice(0,18)+' '+r(a.x-b.x)+','+r(a.y-b.y)+' '+r(a.width)+'x'+r(a.height);
if(x.type==='TEXT'){l+=' "'+x.characters.slice(0,24).replace(/\n/g,'⏎')+'" '+(x.fontName===figma.mixed?'mix':x.fontName.family.replace('Geist','')+x.fontName.style)+' '+String(x.fontSize)+'/'+(x.lineHeight.unit==='AUTO'?'auto':r(x.lineHeight.value)+(x.lineHeight.unit==='PERCENT'?'%':''))+(x.letterSpacing?.value?' ls'+r(x.letterSpacing.value):'')}
if(f)l+=' f'+f;if(s)l+=' s'+s+'*'+(x.strokeWeight===figma.mixed?[x.strokeTopWeight,x.strokeRightWeight,x.strokeBottomWeight,x.strokeLeftWeight].join('/'):r(x.strokeWeight));
const rad=x.cornerRadius;if(rad)l+=' r'+(rad===figma.mixed?[x.topLeftRadius,x.topRightRadius,x.bottomRightRadius,x.bottomLeftRadius].join('/'):rad);
if(x.opacity!==1)l+=' o'+r(x.opacity);if(x.effects?.filter(e=>e.visible).length)l+=' fx'+x.effects.filter(e=>e.visible).map(e=>e.offset?e.offset.x+','+e.offset.y+','+e.radius+','+(e.spread||0)+','+hex(e.color):e.type).join(';');
const bare=!f&&!s&&x.type!=='TEXT'&&!rad&&x.opacity===1;if(!bare||d===0){out.push(l);cnt++}if('children' in x&&!/^Icon/.test(x.name))for(const c of x.children)await walk(c,d+1);else if(/^Icon/.test(x.name)&&bare){out.push(l+' '+(await paint((x.findOne(y=>y.strokes?.length||0)||{}).strokes)));cnt++}}
await walk(n,0);result[id]=out.join('\n')+'\n'}
return {result,missing};`;

const [command, ...rest] = process.argv.slice(2);
if (command === 'script') {
  const ids = rest.length ? rest : Object.keys(current);
  console.log(`const ids = ${JSON.stringify(ids)};\n${CODE}`);
} else if (command === 'save') {
  const { result, missing } = JSON.parse(readFileSync(rest[0], 'utf8'));
  if (missing?.length) console.error(`Not found in Figma: ${missing.join(', ')}`);
  const changed = [];
  for (const [id, text] of Object.entries(result)) {
    if (current[id] !== undefined && current[id] !== text) changed.push(text.split('\n')[0]);
    current[id] = text;
  }
  writeFileSync(FILE, `{\n${Object.entries(current).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}`);
  console.log(`${Object.keys(result).length} specimens read, ${changed.length} differ from before.`);
  for (const line of changed) console.log(`CHANGED ${line}`);
} else {
  console.error('Use: script [node ids…] | save <result.json>');
  process.exit(2);
}
