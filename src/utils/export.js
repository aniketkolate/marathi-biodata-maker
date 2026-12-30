export async function saveFile(filename, blob) {
  if (window.claude?.use) {
    const downloads = await window.claude.use('downloads');
    if (!downloads) throw new Error('unavailable');
    return downloads.save({ filename, data: blob });
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export async function exportPage(node, type) {
  await document.fonts.ready;
  const [{ toPng, toJpeg }, { jsPDF }] = await Promise.all([import('html-to-image'), import('jspdf')]);
  const opts = { pixelRatio: 2.5, width: 794, height: 1123, style: { transform: 'none' } };
  if (type === 'png') return saveFile('biodata.png', await (await fetchData(await toPng(node, opts))));
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  pdf.addImage(await toJpeg(node, { ...opts, quality: 0.95 }), 'JPEG', 0, 0, 210, 297);
  return saveFile('biodata.pdf', pdf.output('blob'));
}
function fetchData(url) { // data: URL to Blob without fetch (blocked by strict CSP)
  const [head, body] = url.split(',');
  const bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0));
  return new Blob([bytes], { type: head.slice(5).split(';')[0] });
}
export function readPhoto(file, max = 700, type = 'image/jpeg') {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = Object.assign(document.createElement('canvas'), { width: img.width * k, height: img.height * k });
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL(type, 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
