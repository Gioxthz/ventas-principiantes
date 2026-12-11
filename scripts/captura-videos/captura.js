// Pegar en la página del reel (después de abrir la ventana 'recv' con un clic real).
window.rw = window.open('', 'recv');
window.acks = [];
window.addEventListener('message', e => { if (e.data && e.data.ok) acks.push(e.data); });
window.snd = (n, data) => new Promise(r => {
  const k = acks.length; rw.postMessage({ n, data }, '*');
  const t = setInterval(() => { if (acks.length > k) { clearInterval(t); r(acks[acks.length - 1].status); } }, 100);
  setTimeout(() => r('timeout'), 15000);
});

// Cuadros completos: uno cada `iv0` s, hojas de 8 (4x2) con el tiempo en amarillo. Guarda f_<p>s0.jpg, s1...
window.capF = async (p, st = 0, iv0 = 1.0) => {
  const v = document.querySelectorAll('video')[0]; v.muted = true; v.pause(); v.currentTime = st;
  await new Promise(r => setTimeout(r, 2000));
  const D = v.duration, N = Math.floor((D - st - 0.3) / iv0) + 1, ns = Math.ceil(N / 8), sheets = [];
  for (let s = 0; s < ns; s++) { const c = document.createElement('canvas'); c.width = 1440; c.height = 1280; const x = c.getContext('2d'); x.font = 'bold 22px Arial'; sheets.push([c, x]); }
  let nf = 0; v.play();
  await new Promise(res => { const iv = setInterval(() => {
    const t = v.currentTime - st;
    while (nf < N && nf * iv0 + 0.3 <= t + 0.05) { const [c, x] = sheets[Math.floor(nf / 8)], i = nf % 8; x.drawImage(v, (i % 4) * 360, Math.floor(i / 4) * 640, 360, 640); x.fillStyle = 'yellow'; x.fillText(v.currentTime.toFixed(1), (i % 4) * 360 + 5, Math.floor(i / 4) * 640 + 25); nf++; }
    if (v.ended || v.currentTime >= D - 0.3 || nf >= N) { v.pause(); clearInterval(iv); res(); } else if (v.paused) v.play();
  }, 40); });
  const out = []; for (let s = 0; s < ns; s++) out.push(await snd(p + 's' + s, sheets[s][0].toDataURL('image/jpeg', 0.75)));
  return (window.capDone = out);
};

// Tiras de subtítulos: franja [y0, y0+h0] (fracción de la altura) cada 0.22 s. Guarda f_<p>.jpg
window.capS = async (p, y0 = 0.665, h0 = 0.06, st = 0) => {
  const v = document.querySelectorAll('video')[0]; v.muted = true; v.pause(); v.currentTime = st;
  await new Promise(r => setTimeout(r, 2000));
  const D = v.duration, W = 360, H = 24, per = 60, sc = document.createElement('canvas'); sc.width = W * 5; sc.height = H * per;
  const sx = sc.getContext('2d'); sx.font = '11px Arial'; let n = 0; const step = Math.max(0.22, (D - st) / 300); v.play();
  await new Promise(res => { const iv = setInterval(() => {
    const t = v.currentTime;
    while (st + n * step + 0.1 <= t && n < 300) { const col = Math.floor(n / per), row = n % per; sx.drawImage(v, 0, v.videoHeight * y0, v.videoWidth, v.videoHeight * h0, col * W, row * H, W, H); sx.fillStyle = 'yellow'; sx.fillText(t.toFixed(1), col * W + 2, row * H + 10); n++; }
    if (v.ended || t >= D - 0.4) { v.pause(); clearInterval(iv); res(); } else if (v.paused) v.play();
  }, 40); });
  return (window.capDone = await snd(p, sc.toDataURL('image/jpeg', 0.85)));
};
