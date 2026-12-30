import { ART } from '../data/art';
import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
const Preview = forwardRef(function Preview({ data, template }, pageRef) {
  const wrap = useRef(null), body = useRef(null);
  const [zoom, setZoom] = useState(0.5);
  const [, setLoaded] = useState(0);
  const art = ART[template.art]?.(data.accent || template.accent) || {};
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setZoom(Math.min(1, e.contentRect.width / 794)));
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(() => { // shrink long content so it always fits one A4 page
    const el = body.current;
    el.style.transform = 'none';
    const css = getComputedStyle(el.parentElement);
    const room = 1123 - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    el.style.transform = `scale(${Math.min(1, room / el.scrollHeight)})`;
  });
  const style = { '--paper': template.paper, '--ink': template.ink, '--accent': data.accent || template.accent, fontSize: data.size };
  return (
    <div ref={wrap} className="preview">
      <div style={{ width: 794 * zoom, height: 1123 * zoom, overflow: 'hidden' }}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          <div ref={pageRef} className={`page ${template.frame}`} style={style}>
            {data.bg && <img className="bg" src={data.bg} alt="" />}
            {art.mark && <img className="mark" src={art.mark} alt="" />}
            {art.top && <img className="top" src={art.top} alt="" />}
            {art.bottom && <img className="bottom" src={art.bottom} alt="" />}
            {art.sides && ['l', 'r'].map(s => <img key={s} className={`side-art ${s}`} src={art.sides} alt="" />)}
            {art.corner && ['tl', 'tr', 'bl', 'br'].map(c => <img key={c} className={`corner ${c}`} src={art.corner} alt="" />)}
            <div ref={body} className="content" onLoad={() => setLoaded(n => n + 1)}>
              {data.emblem && <img className="emblem" src={data.emblem} alt="" />}
              <p className="mantra">{data.mantra}</p>
              <h2>{data.title}</h2>
              {data.photo && <img className={`portrait ${data.shape}`} src={data.photo} alt="" />}
              {data.sections.map(s => {
                const filled = s.fields.filter(f => f.value.trim());
                return filled.length > 0 && (
                  <section key={s.id}><h3>{s[data.lang]}</h3>
                    <dl>{filled.map(f => <div key={f.id}><dt>{f[data.lang]}</dt><dd>{f.value}</dd></div>)}</dl>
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
