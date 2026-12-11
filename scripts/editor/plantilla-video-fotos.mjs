// Plantilla de video con fotos o capturas (ejemplo: serie "Día N vendiendo ropa desde cero"). Cambia SHOTS, TOP, TOTAL, AUDIO y ASS. Uso: node video23/build23.mjs  (desde %USERPROFILE%\editor-tools)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const HOME = process.env.USERPROFILE.replace(/\\/g, '/');
const ET = `${HOME}/editor-tools`;
const CAP = `${HOME}/Editor de IA/Videos crudos/capturas-proceso/`;
const FOT = process.env.FOTOS_TIENDA || `${HOME}/Documents/Fotos tienda/`; // tu carpeta de fotos
const W = path.join(ET, 'video23', 'tmp_xf'); fs.mkdirSync(W, { recursive: true });
const FPS = 30, FG_Y = 360, FG_H = 960;
const c = n => { const f = fs.readdirSync(CAP).find(x => x.startsWith(n + '_')); if (!f) throw new Error('falta ' + n); return CAP + f; };
const ed = n => FOT + 'editadas/' + n;
const mk = n => FOT + 'mockups/' + n;
const MOS = path.join(ET, 'video1', 'mosaico.jpg');
const SC = n => path.join(ET, 'video1', n + '_sincara.jpg');

const TOTAL = 54.2, AUDIO = 'voz23c.mp3', ASS = 'subs23c.ass';
// [imagen, inicio, fin]
const SHOTS = [
  [c('2026-11-21_01'), 0, 2.4], [c('2026-11-21_11'), 2.4, 4.3],
  [c('2026-11-21_05'), 4.3, 5.9], [c('2026-11-21_06'), 5.9, 7.4], [c('2026-11-21_09c'), 7.4, 8.9],
  [c('2026-11-21_11'), 8.9, 9.7], [c('2026-11-21_15'), 9.7, 10.4], [c('2026-11-21_20'), 10.4, 11.3], [c('2026-11-21_08'), 11.3, 13.2],
  [c('2026-11-21_26'), 13.2, 15.3], [c('2026-11-21_31'), 15.3, 17.8],
  [c('2026-11-22_01'), 17.8, 23.8],
  [mk('prenda1_modelo.png'), 23.8, 26.7], [mk('prenda2_modelo.jpg'), 26.7, 29.4],
  [c('2026-11-23_01'), 29.4, 31.5],
  [SC('camel'), 31.5, 33.6], [SC('negra'), 33.6, 34.8],
  // Orden del cierre: "pero aquí sigo" → sígueme → mándame mensaje → "¿quieres saber qué pasó el día cinco?"
  [c('2026-11-21_09c'), 34.8, 39.67],
  [c('2026-11-21_01'), 39.67, 41.5], [c('2026-11-21_11'), 41.5, 43.2], [c('2026-11-22_04'), 43.2, 46.07],
  [MOS, 46.07, 48.9],
  [mk('prenda3_modelo.png'), 48.9, TOTAL] ];
const XF = 0.25; // fundido entre tomas (cada toma, salvo la última, dura XF de más)
// [inicio, fin, texto, tipo]  tipo: 1 gancho · 2 CTA · 'clock' hora · 'bub' burbuja de chat · otro: Top
const TOP = [
  [0, 4.3, 'DÍA 1, 2 Y 3\\NVENDIENDO ROPA\\NDESDE CERO', 1],
  [4.3, 8.9, 'DÍA 1: MI PÁGINA'], [8.9, 9.7, 'FACEBOOK'], [9.7, 10.4, 'INSTAGRAM'], [10.4, 11.3, 'TIKTOK'], [11.3, 13.2, 'TODO EN 1 DÍA'],
  [13.2, 17.8, 'MARKETPLACE\\NY GRUPOS'],
  [17.8, 31.5, 'DÍAS 2 Y 3'],
  [19.6, 20.6, '9:00 AM', 'clock'], [20.6, 21.4, '12:00 PM', 'clock'], [21.4, 22.2, '4:00 PM', 'clock'], [22.2, 23.8, '10:00 PM', 'clock'],
  [26.8, 29.4, '¿Sigue disponible?', 'bub1'], [28.1, 29.4, '¿Dónde entregas?', 'bub2'],
  [29.4, 31.5, '0 VENTAS', 'clock'],
  [31.5, 34.9, '¿ME DESANIMÉ?\\NTANTITO'], [34.9, 36.0, 'PERO AQUÍ SIGO'],
  [36.0, 39.9, 'EL DÍA 5\\NPASÓ ALGO...'],
  [39.9, 43.5, 'Y CON FE,\\NESTE NEGOCIO VA A\\NSALIR ADELANTE'],
  [43.5, 49.8, 'SÍGUEME Y APRENDE\\NA CREAR TU PÁGINA\\NDE VENTAS PASO A PASO'],
  [49.8, TOTAL, '¿TE LA LLEVO?\\NMÁNDAME MENSAJE', 2] ];

function dims(f) {
  const b = fs.readFileSync(f);
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  let i = 2; while (i < b.length) { const m = b[i + 1], L = b.readUInt16BE(i + 2); if (m >= 0xC0 && m <= 0xC3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + L; }
  throw new Error('dims ' + f);
}
const ok = f => fs.existsSync(f) && fs.statSync(f).size > 0;
function ff(args, out, cwd = ET) {
  if (fs.existsSync(out)) fs.unlinkSync(out);
  const r = spawnSync('node', [path.join(ET, 'ffmpeg.mjs'), ...args, out], { cwd, encoding: 'utf8', maxBuffer: 1 << 26 });
  if (!ok(out)) { console.error(r.stderr?.slice(-2000)); throw new Error('falló ' + out); }
}
const ev = x => Math.round(x / 2) * 2;

const clips = [];
SHOTS.forEach(([img, s, e0], k) => {
  const e = k < SHOTS.length - 1 ? e0 + XF : e0;
  const N = Math.round(e * FPS) - Math.round(s * FPS), D = +(N / FPS).toFixed(4);
  const [iw, ih] = dims(img);
  const bg = path.join(W, `bg${k}.jpg`), out = path.join(W, `clip${String(k).padStart(2, '0')}.mp4`);
  if (ok(out)) { clips.push(out); return; }
  ff(['-i', img, '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:4,eq=brightness=-0.32:saturation=0.8', '-frames:v', '1', '-q:v', '3'], bg);
  const wide = iw / ih > 1.15;
  let fc;
  if (wide) {
    const fw = ev(iw * FG_H / ih);
    fc = `[1:v]scale=${fw}:${FG_H},crop=1080:${FG_H}:x='(iw-1080)*min(t/${D}\\,1)':y=0[fg];[0:v][fg]overlay=0:${FG_Y}`;
  } else {
    let w = 900, h = ev(900 * ih / iw); if (h > FG_H) { h = FG_H; w = ev(FG_H * iw / ih); }
    fc = `[1:v]scale=${w * 2}:${h * 2},zoompan=z='1+0.07*on/${N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${N}:s=${w}x${h}:fps=${FPS}[fg];[0:v][fg]overlay=${(1080 - w) / 2}:${FG_Y + (FG_H - h) / 2}`;
  }
  const Dms = Math.ceil(D * 1000 + 200) + 'ms';
  const inFg = wide ? ['-loop', '1', '-t', Dms, '-i', img] : ['-i', img];
  ff(['-loop', '1', '-t', Dms, '-i', bg, ...inFg, '-filter_complex', fc + `,fps=${FPS},format=yuv420p`, '-frames:v', String(N), '-an', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '20'], out);
  clips.push(out); console.log('toma', k, path.basename(img), D + 's', wide ? 'paneo' : 'zoom');
});

const tc = x => { const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = (x % 60).toFixed(2).padStart(5, '0'); return `${h}:${String(m).padStart(2, '0')}:${s}`; };
let ass = fs.readFileSync(path.join(ET, 'assets', ASS), 'utf8').replace(/^\uFEFF/, '');
ass = ass.replace(/(Style: Reel,[^\n]*?),60,60,\d+,1/, '$1,60,60,470,1');
ass = ass.replace(/(Style: Reel[^\n]*\n)/, `$1Style: Top,Arial,80,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,3,16,0,8,80,80,170,1
Style: Hook,Arial,92,&H0000FFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,3,18,0,8,70,70,170,1
Style: Clock,Arial,150,&H0000FFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,10,4,5,60,60,0,1
Style: Bub,Arial,64,&H00FFFFFF,&H00FFFFFF,&H00FF8A1F,&H00000000,0,0,0,0,100,100,0,0,3,26,0,5,60,60,0,1
`);
// Sin textos arriba; solo horas, burbujas de mensajes y "0 VENTAS"
for (const [s, e, t, kind] of TOP.filter(x => x[3] === 'clock' || String(x[3]).startsWith('bub'))) {
  let st = 'Top', fx = '{\\fad(120,120)}';
  if (kind === 1) { st = 'Hook'; fx = '{\\fad(0,200)\\t(0,250,\\fscx108\\fscy108)}'; }
  else if (kind === 2) { fx = '{\\fad(200,0)\\t(0,300,\\fscx105\\fscy105)}'; }
  else if (kind === 'clock') { st = 'Clock'; fx = '{\\pos(540,840)\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)}'; }
  else if (kind === 'bub1') { st = 'Bub'; fx = '{\\an4\\pos(110,760)\\fad(150,0)\\fscx60\\fscy60\\t(0,150,\\fscx100\\fscy100)}'; }
  else if (kind === 'bub2') { st = 'Bub'; fx = '{\\an4\\pos(110,920)\\fad(150,0)\\fscx60\\fscy60\\t(0,150,\\fscx100\\fscy100)}'; }
  ass = ass.trimEnd() + `\nDialogue: 1,${tc(s)},${tc(e)},${st},,0,0,0,,${fx}${t}`;
}
const assOut = 'v23.ass';
fs.writeFileSync(path.join(ET, 'assets', assOut), ass + '\n', 'utf8');

const final = path.join(ET, 'video23', 'video23.mp4');
const FIN = path.join(ET, 'video23', 'fin'), FA = path.join(FIN, 'assets');
fs.rmSync(FIN, { recursive: true, force: true }); fs.mkdirSync(FA, { recursive: true });
fs.copyFileSync(path.join(ET, AUDIO), path.join(FIN, 'voz.mp3'));
// fundidos encadenados: la toma k entra en su inicio nominal
let chain = '', prev = '0:v';
for (let k = 1; k < clips.length; k++) {
  const off = (Math.round(SHOTS[k][1] * FPS) / FPS).toFixed(3);
  chain += `[${prev}][${k}:v]xfade=transition=fade:duration=${XF}:offset=${off}[x${k}];`; prev = `x${k}`;
}
const FO = 1.0; // final suave: imagen y voz se apagan juntas
ff([...clips.flatMap(f => ['-i', f]), '-i', 'voz.mp3', '-filter_complex',
  `${chain}[${prev}]subtitles=${assOut}:fontsdir=.,fade=t=out:st=${(TOTAL - FO).toFixed(2)}:d=${FO}[vo];[${clips.length}:a]apad,atrim=0:${TOTAL},afade=t=out:st=${(TOTAL - FO).toFixed(2)}:d=${FO}[ao]`,
  '-map', '[vo]', '-map', '[ao]', '-t', Math.round(TOTAL * 1000) + 'ms', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart'], final, FIN);
fs.rmSync(FIN, { recursive: true, force: true });
console.log('LISTO', final);
