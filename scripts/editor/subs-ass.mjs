// Convierte <nombre>.words.json (de whisper.mjs) en subtítulos ASS de 1 palabra estilo reel.
// Uso: node subs-ass.mjs archivo.words.json salida.ass [colorHex=FFFF00] [tamaño=90]
import fs from 'node:fs';
const [inp, out, color = 'FFFF00', size = '90'] = process.argv.slice(2);
const { words } = JSON.parse(fs.readFileSync(inp, 'utf8'));
const bgr = color.match(/../g).reverse().join('');
const t = s => { const cs = Math.round(s * 100); return `${Math.floor(cs / 360000)}:${String(Math.floor(cs / 6000) % 60).padStart(2, '0')}:${String(Math.floor(cs / 100) % 60).padStart(2, '0')}.${String(cs % 100).padStart(2, '0')}`; };
let ass = `[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Reel,Arial,${size},&H00${bgr},&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,3,2,60,60,560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;
for (const w of words) {
  const txt = w.text.replace(/[{}]/g, '').toUpperCase();
  ass += `Dialogue: 0,${t(w.start)},${t(Math.max(w.end, w.start + 0.15))},Reel,,0,0,0,,{\\fscx80\\fscy80\\t(0,80,\\fscx100\\fscy100)}${txt}\n`;
}
fs.writeFileSync(out, ass);
console.log('OK ->', out, `(${words.length} palabras)`);
