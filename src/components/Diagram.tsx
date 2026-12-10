import { useEffect, useId, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { useEdition } from '../app/context';

export default function Diagram() {
  const { language, t } = useEdition();
  const dialog = useRef<HTMLDialogElement>(null);
  const [sequence, setSequence] = useState(false);
  const [mermaidSvg, setMermaidSvg] = useState('');
  const [error, setError] = useState(false);
  const id = useId().replace(/[^a-z0-9]/gi, '');
  useEffect(() => {
    if (!sequence || mermaidSvg) return;
    let cancelled = false;
    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'neutral',
          fontFamily: 'Inter, sans-serif',
        });
        const { svg } = await mermaid.render(
          `sequence${id}`,
          'sequenceDiagram\n participant P as Producer\n participant Q as Queue\n participant W as Worker\n participant D as Database\n P->>Q: Submit work\n Q->>W: Deliver message\n W->>D: Apply business operation\n D-->>W: Result\n W-->>Q: Acknowledge',
        );
        if (!cancelled) setMermaidSvg(svg);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [sequence, mermaidSvg, id]);
  const labels =
    language === 'th'
      ? ['ระบบรับงาน', 'คิวข้อความ', 'Worker', 'ฐานข้อมูล']
      : ['Producer', 'Message queue', 'Worker', 'Database'];
  const illustration = (
    <svg viewBox="0 0 820 270" role="img" aria-label={t.diagram} className="architecture-svg">
      <defs>
        <marker
          id={`arrow${id}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
      </defs>
      {labels.map((label, i) => (
        <g key={label}>
          <rect
            x={25 + i * 202}
            y="70"
            width="162"
            height="95"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text
            x={106 + i * 202}
            y="124"
            textAnchor="middle"
            fill="currentColor"
            fontSize="16"
            fontFamily="Inter, Noto Sans Thai Variable, sans-serif"
          >
            {label}
          </text>
          {i < 3 && (
            <path
              d={`M${187 + i * 202} 117h35`}
              stroke="currentColor"
              fill="none"
              markerEnd={`url(#arrow${id})`}
            />
          )}
        </g>
      ))}
      <path
        d="M713 165v47H510v-40"
        fill="none"
        stroke="currentColor"
        strokeDasharray="5 4"
        markerEnd={`url(#arrow${id})`}
      />
      <text
        x="610"
        y="239"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontFamily="Inter, Noto Sans Thai Variable, sans-serif"
      >
        {language === 'th' ? 'บันทึกผลการทำงาน' : 'Record the result'}
      </text>
    </svg>
  );
  const content = sequence ? (
    mermaidSvg ? (
      <div className="mermaid-container" dangerouslySetInnerHTML={{ __html: mermaidSvg }} />
    ) : (
      <p role="status">
        {error
          ? language === 'th'
            ? 'แสดงแผนภาพไม่ได้ โปรดเลือกแผนภาพระบบ'
            : 'Unable to load. Choose the system diagram.'
          : language === 'th'
            ? 'กำลังสร้างแผนภาพ…'
            : 'Rendering diagram…'}
      </p>
    )
  ) : (
    illustration
  );
  return (
    <figure className="diagram-figure">
      <div className="diagram-toolbar">
        <button
          className={!sequence ? 'selected' : ''}
          onClick={() => setSequence(false)}
          aria-pressed={!sequence}
        >
          {t.diagram}
        </button>
        <button
          className={sequence ? 'selected' : ''}
          onClick={() => setSequence(true)}
          aria-pressed={sequence}
        >
          Sequence (Mermaid)
        </button>
        <button className="expand-diagram" onClick={() => dialog.current?.showModal()}>
          <Maximize2 size={16} />
          {t.expand}
        </button>
      </div>
      <div className="diagram-content">{content}</div>
      <figcaption>{t.diagramNote}</figcaption>
      <dialog ref={dialog} className="diagram-dialog" aria-label={t.diagram}>
        <button
          className="dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label={t.close}
        >
          <X size={22} />
        </button>
        <div>{content}</div>
        <p className="caption">{t.diagramNote}</p>
      </dialog>
    </figure>
  );
}
