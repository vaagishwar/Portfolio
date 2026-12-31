function Sparkle({ className }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 2c0 8-6 14-14 14 8 0 14 6 14 14 0-8 6-14 14-14C22 16 16 10 16 2Z" fill="currentColor"/>
  </svg>
}

export function CanvasTools() {
  return (
    <div className="canvas-tools floating-sticker" aria-hidden="true">
      <span className="canvas-tool-active"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m5 3 13 10-6.5 1.5-3 6.5L5 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg></span>
      <span><svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M9 3 7 21M17 3l-2 18M3 9h18M3 15h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span>
      <span><svg width="19" height="19" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg></span>
      <span className="canvas-type-tool">T</span>
      <span><Sparkle/></span>
    </div>
  )
}

export function LeftStickers() {
  return (
    <div className="sticker-rail sticker-rail-left" aria-hidden="true">
      <div className="terminal-sticker floating-sticker">
        <div className="terminal-title"><span className="window-dots"><i/><i/><i/></span><span>portfolio.jsx</span><span className="terminal-slash">/</span></div>
        <div className="terminal-code"><span className="code-line"><span className="code-purple">const</span> curiosity = <span className="code-green">true</span>;</span><span className="code-line"><span className="code-gray">// always learning</span></span></div>
      </div>
      <div className="rail-note-wrap">
        <div className="note-sticker floating-sticker">
          <span className="note-clip" />
          <span className="note-label">A LITTLE REMINDER</span>
          <span className="note-script">build.<br/>break.<br/>learn.</span>
          <Sparkle className="note-star"/>
          <span className="note-underline"/>
        </div>
        <div className="code-sticker floating-sticker">&lt;/&gt;</div>
      </div>
      <CanvasTools/>
    </div>
  )
}

export function RightStickers() {
  return (
    <div className="sticker-rail sticker-rail-right" aria-hidden="true">
      <div className="comment-sticker floating-sticker">
        <div className="comment-header"><span className="comment-avatar">V</span><span>Vaagii</span><span className="comment-meta">note to self</span></div>
        <div className="comment-text">Make things that<br/>feel good to use.</div>
      </div>
      <div className="palette-sticker floating-sticker">
        <div className="palette-label">MY COLOR PALETTE <span>✦</span></div>
        <div className="palette-body"><span className="swatch swatch-yellow"/><span className="swatch swatch-blue"/><span className="swatch swatch-purple"/><span className="palette-code">#FCD34D</span></div>
      </div>
      <div className="meter-sticker floating-sticker">
        <div className="meter-label"><span>curiosity</span><b>100%</b></div>
        <div className="meter-track"><span/><i/><i/><i/><b/></div>
      </div>
      <div className="pointer-sticker floating-sticker">
        <svg viewBox="0 0 28 32" width="24" height="28" aria-hidden="true"><path d="M3 2v23l6.6-6.2 4.6 10.3 4.6-2.1-4.7-10.1H24L3 2Z" fill="#AD85F7" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/></svg>
        <span>Vaagii</span>
      </div>
    </div>
  )
}
