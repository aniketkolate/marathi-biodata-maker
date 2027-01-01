import { ART } from '../data/art';
import { marathiSampleValue, marathiTitle } from '../data/fields';
import { forwardRef, useLayoutEffect, useRef, useState } from 'react';
const Preview = forwardRef(function Preview({ data, template }, pageRef) {
  const wrap = useRef(null), body = useRef(null);
  const [zoom, setZoom] = useState(0.5);
  const [, setLoaded] = useState(0);
  const art = ART[template.art]?.(template.accent) || {};
  const pageTop = Number.parseFloat(template.pad || '50px');
  const portraitTop = 100 - pageTop;
  const headerStyle = data.photo
    ? { '--portrait-top': `${portraitTop}px`, minHeight: `${Math.max(132, portraitTop + 112)}px` }
    : undefined;
  useLayoutEffect(() => {
    setZoom(Math.min(1, wrap.current.clientWidth / 794));
    const ro = new ResizeObserver(([e]) => setZoom(Math.min(1, e.contentRect.width / 794)));
    ro.observe(wrap.current);
    document.fonts.ready.then(() => setLoaded(n => n + 1));
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(() => { // shrink long content so it always fits one A4 page
    const el = body.current;
    el.style.transform = 'none';
    const css = getComputedStyle(el.parentElement);
    const room = 1123 - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    if (template.frame === 'classic') { // largest font that fits, so the text uses the full width
      el.style.height = el.style.fontSize = '';
      let size = 19;
      do el.style.fontSize = `${size}px`; while (el.scrollHeight > room && (size -= 0.25) > 11);
    } else el.style.height = el.style.fontSize = '';
    const scale = Math.min(1, room / el.scrollHeight);
    if (template.frame === 'classic' && scale === 1) el.style.height = `${room}px`; // share spare space between sections
    el.style.transform = `scale(${scale})`;
  });
  const style = { '--paper': template.paper, '--ink': template.ink, '--accent': template.accent, fontSize: 16, padding: template.pad };
  const bg = data.bg || template.bg;
  const emblem = template.printed ? '' : data.emblem || template.emblem;
  return (
    <div ref={wrap} className="preview">
      <div style={{ width: 794 * zoom, height: 1123 * zoom, overflow: 'hidden' }}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          <div ref={pageRef} className={`page ${template.frame}`} style={style}>
            {bg && <img className="bg" src={bg} alt="" />}
            {art.mark && <img className="mark" src={art.mark} alt="" />}
            {art.top && <img className="top" src={art.top} alt="" />}
            {art.bottom && <img className="bottom" src={art.bottom} alt="" />}
            {art.sides && ['l', 'r'].map(s => <img key={s} className={`side-art ${s}`} src={art.sides} alt="" />)}
            {art.corner && ['tl', 'tr', 'bl', 'br'].map(c => <img key={c} className={`corner ${c}`} src={art.corner} alt="" />)}
            <div ref={body} className="content" onLoad={() => setLoaded(n => n + 1)}>
              <div className={`biodata-header${data.photo ? ' has-photo' : ''}`} style={headerStyle}>
                <div className="biodata-heading">
                  {emblem && <img className="emblem" src={emblem} alt="" />}
                  {!template.printed && <p className="mantra">{data.mantra}</p>}
                  <h2>{marathiTitle(data.title)}</h2>
                </div>
                {data.photo && <img className={`portrait ${data.shape}`} src={data.photo} alt="" />}
              </div>
              {data.sections.map(s => {
                const filled = s.fields.filter(f => !f.hidden && f.value.trim());
                return filled.length > 0 && (
                <section key={s.id} className={s.id}><h3>{s.mr}</h3>
                  <dl>{filled.map(f => <div key={f.id}><dt>{f.mr}</dt><dd>{marathiSampleValue(f)}</dd></div>)}</dl>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
export default Preview;
