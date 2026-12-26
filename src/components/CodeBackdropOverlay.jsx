/**
 * Full-screen edge-to-edge static programming code snippets across
 * Python, JavaScript, React, AI/ML, SQL, HTML, and CSS.
 * Pure free-floating glowing text only — zero boxes, terminals, or lines.
 */
const CODE_SNIPPETS = [
  // Top band (3% - 16%) — left, center, right
  {
    id: 'py-def',
    depth: 'far',
    tone: 'blue',
    dir: 'ne',
    code: 'def detect_frame(tensor, conf=0.88):',
    style: { top: '4%', left: '2%', '--float-dur': '31s', '--float-delay': '-4s', '--base-opacity': '0.2' },
    desktopOnly: false,
  },
  {
    id: 'html-main',
    depth: 'far',
    tone: 'silver',
    dir: 'sw',
    code: '<main class="cinematic-viewport">',
    style: { top: '6%', left: '29%', '--float-dur': '34s', '--float-delay': '-12s', '--base-opacity': '0.16' },
    desktopOnly: true,
  },
  {
    id: 'sql-select',
    depth: 'mid',
    tone: 'cyan',
    dir: 'se',
    code: 'SELECT model_id, AVG(accuracy) FROM runs;',
    style: { top: '5%', left: '53%', '--float-dur': '26s', '--float-delay': '-7s', '--base-opacity': '0.25' },
    desktopOnly: true,
  },
  {
    id: 'react-hook',
    depth: 'near',
    tone: 'blue',
    dir: 'nw',
    code: 'const [state, setState] = useState(null);',
    style: { top: '8%', right: '2%', '--float-dur': '22s', '--float-delay': '-2s', '--base-opacity': '0.32' },
    desktopOnly: false,
  },
  {
    id: 'css-blur',
    depth: 'mid',
    tone: 'silver',
    dir: 'sw',
    code: 'backdrop-filter: blur(24px) saturate(140%);',
    style: { top: '13%', left: '14%', '--float-dur': '28s', '--float-delay': '-15s', '--base-opacity': '0.23' },
    desktopOnly: true,
  },
  {
    id: 'ml-torch',
    depth: 'mid',
    tone: 'cyan',
    dir: 'ne',
    code: 'with torch.no_grad(): logits = net(x)',
    style: { top: '15%', right: '14%', '--float-dur': '25s', '--float-delay': '-9s', '--base-opacity': '0.26' },
    desktopOnly: false,
  },

  // Upper-mid band (20% - 35%) — edge to edge
  {
    id: 'js-async',
    depth: 'near',
    tone: 'silver',
    dir: 'se',
    code: 'const stream = await fetch("/api/telemetry");',
    style: { top: '21%', left: '3%', '--float-dur': '21s', '--float-delay': '-6s', '--base-opacity': '0.31' },
    desktopOnly: false,
  },
  {
    id: 'py-fit',
    depth: 'far',
    tone: 'blue',
    dir: 'nw',
    code: 'pipeline.fit(X_train, y_train)',
    style: { top: '23%', left: '36%', '--float-dur': '33s', '--float-delay': '-19s', '--base-opacity': '0.17' },
    desktopOnly: true,
  },
  {
    id: 'html-canvas',
    depth: 'far',
    tone: 'cyan',
    dir: 'ne',
    code: '<canvas data-depth="3d" aria-hidden="true" />',
    style: { top: '25%', left: '62%', '--float-dur': '30s', '--float-delay': '-11s', '--base-opacity': '0.18' },
    desktopOnly: true,
  },
  {
    id: 'ai-yolo',
    depth: 'mid',
    tone: 'blue',
    dir: 'sw',
    code: 'results = yolo.predict(img, iou=0.45)',
    style: { top: '28%', right: '3%', '--float-dur': '24s', '--float-delay': '-3s', '--base-opacity': '0.28' },
    desktopOnly: false,
  },
  {
    id: 'css-grid',
    depth: 'mid',
    tone: 'silver',
    dir: 'ne',
    code: 'transform: translate3d(0, -14px, 40px);',
    style: { top: '33%', left: '19%', '--float-dur': '27s', '--float-delay': '-14s', '--base-opacity': '0.22' },
    desktopOnly: true,
  },
  {
    id: 'sql-join',
    depth: 'far',
    tone: 'cyan',
    dir: 'nw',
    code: 'INNER JOIN metrics m ON m.run_id = r.id',
    style: { top: '35%', left: '47%', '--float-dur': '35s', '--float-delay': '-8s', '--base-opacity': '0.16' },
    desktopOnly: true,
  },

  // Center band (40% - 56%) — edge to edge
  {
    id: 'react-effect',
    depth: 'mid',
    tone: 'cyan',
    dir: 'se',
    code: 'useEffect(() => syncObserver(), [active]);',
    style: { top: '41%', left: '2%', '--float-dur': '25s', '--float-delay': '-10s', '--base-opacity': '0.27' },
    desktopOnly: false,
  },
  {
    id: 'ml-loss',
    depth: 'far',
    tone: 'silver',
    dir: 'sw',
    code: 'loss.backward(); optimizer.step()',
    style: { top: '43%', left: '34%', '--float-dur': '32s', '--float-delay': '-21s', '--base-opacity': '0.15' },
    desktopOnly: true,
  },
  {
    id: 'js-promise',
    depth: 'near',
    tone: 'blue',
    dir: 'nw',
    code: 'await Promise.allSettled(workers.map(run));',
    style: { top: '45%', right: '2%', '--float-dur': '20s', '--float-delay': '-5s', '--base-opacity': '0.32' },
    desktopOnly: false,
  },
  {
    id: 'py-numpy',
    depth: 'mid',
    tone: 'blue',
    dir: 'ne',
    code: 'embeddings = np.linalg.norm(vecs, axis=-1)',
    style: { top: '51%', left: '16%', '--float-dur': '26s', '--float-delay': '-13s', '--base-opacity': '0.23' },
    desktopOnly: true,
  },
  {
    id: 'html-section',
    depth: 'far',
    tone: 'silver',
    dir: 'se',
    code: '<section id="projects" data-scroll>',
    style: { top: '53%', left: '55%', '--float-dur': '31s', '--float-delay': '-16s', '--base-opacity': '0.17' },
    desktopOnly: true,
  },
  {
    id: 'css-anim',
    depth: 'mid',
    tone: 'cyan',
    dir: 'sw',
    code: 'animation: floatDrift 24s ease-in-out infinite;',
    style: { top: '56%', right: '11%', '--float-dur': '27s', '--float-delay': '-4s', '--base-opacity': '0.24' },
    desktopOnly: false,
  },

  // Lower-mid band (60% - 76%) — edge to edge
  {
    id: 'sql-group',
    depth: 'near',
    tone: 'silver',
    dir: 'ne',
    code: 'GROUP BY category ORDER BY score DESC;',
    style: { top: '62%', left: '4%', '--float-dur': '22s', '--float-delay': '-8s', '--base-opacity': '0.3' },
    desktopOnly: false,
  },
  {
    id: 'react-memo',
    depth: 'far',
    tone: 'blue',
    dir: 'nw',
    code: 'const nodes = useMemo(() => buildGraph(), []);',
    style: { top: '64%', left: '38%', '--float-dur': '34s', '--float-delay': '-23s', '--base-opacity': '0.16' },
    desktopOnly: true,
  },
  {
    id: 'py-fastapi',
    depth: 'mid',
    tone: 'cyan',
    dir: 'se',
    code: '@router.post("/v1/infer", response_model=Out)',
    style: { top: '67%', right: '4%', '--float-dur': '25s', '--float-delay': '-12s', '--base-opacity': '0.26' },
    desktopOnly: false,
  },
  {
    id: 'js-reduce',
    depth: 'mid',
    tone: 'blue',
    dir: 'sw',
    code: 'metrics.reduce((acc, cur) => acc + cur.val, 0)',
    style: { top: '72%', left: '22%', '--float-dur': '28s', '--float-delay': '-6s', '--base-opacity': '0.22' },
    desktopOnly: true,
  },
  {
    id: 'ai-transformer',
    depth: 'far',
    tone: 'cyan',
    dir: 'ne',
    code: 'nn.MultiheadAttention(embed_dim=512, num_heads=8)',
    style: { top: '75%', left: '54%', '--float-dur': '33s', '--float-delay': '-18s', '--base-opacity': '0.18' },
    desktopOnly: true,
  },

  // Bottom band (80% - 95%) — edge to edge
  {
    id: 'css-vars',
    depth: 'mid',
    tone: 'cyan',
    dir: 'nw',
    code: 'text-shadow: 0 0 14px rgba(0, 212, 255, 0.48);',
    style: { top: '81%', left: '3%', '--float-dur': '24s', '--float-delay': '-11s', '--base-opacity': '0.25' },
    desktopOnly: false,
  },
  {
    id: 'html-meta',
    depth: 'far',
    tone: 'silver',
    dir: 'se',
    code: '<article class="glass-surface" tabindex="0">',
    style: { top: '83%', left: '35%', '--float-dur': '30s', '--float-delay': '-7s', '--base-opacity': '0.17' },
    desktopOnly: true,
  },
  {
    id: 'react-jsx',
    depth: 'near',
    tone: 'blue',
    dir: 'sw',
    code: '<Suspense fallback={null}><Stage /></Suspense>',
    style: { top: '86%', right: '3%', '--float-dur': '21s', '--float-delay': '-3s', '--base-opacity': '0.31' },
    desktopOnly: false,
  },
  {
    id: 'py-async',
    depth: 'mid',
    tone: 'silver',
    dir: 'ne',
    code: 'async for chunk in stream_tokens(prompt):',
    style: { top: '91%', left: '15%', '--float-dur': '27s', '--float-delay': '-17s', '--base-opacity': '0.23' },
    desktopOnly: true,
  },
  {
    id: 'sql-index',
    depth: 'far',
    tone: 'blue',
    dir: 'nw',
    code: 'CREATE INDEX idx_telemetry_ts ON logs(ts);',
    style: { top: '92%', left: '58%', '--float-dur': '32s', '--float-delay': '-14s', '--base-opacity': '0.18' },
    desktopOnly: true,
  },
];

/**
 * Individual programming symbols, operators & keywords drifting across all zones.
 */
const CODE_TOKENS = [
  { id: 'tk1', depth: 'mid', tone: 'cyan', dir: 'ne', text: '{ }', style: { top: '9%', left: '21%', '--float-dur': '22s', '--float-delay': '-2s', '--base-opacity': '0.28' }, desktopOnly: false },
  { id: 'tk2', depth: 'far', tone: 'silver', dir: 'sw', text: '</>', style: { top: '11%', left: '78%', '--float-dur': '29s', '--float-delay': '-9s', '--base-opacity': '0.2' }, desktopOnly: false },
  { id: 'tk3', depth: 'near', tone: 'blue', dir: 'se', text: '=>', style: { top: '17%', left: '44%', '--float-dur': '19s', '--float-delay': '-4s', '--base-opacity': '0.32' }, desktopOnly: true },
  { id: 'tk4', depth: 'mid', tone: 'silver', dir: 'nw', text: '[ ]', style: { top: '26%', left: '84%', '--float-dur': '25s', '--float-delay': '-11s', '--base-opacity': '0.24' }, desktopOnly: false },
  { id: 'tk5', depth: 'far', tone: 'cyan', dir: 'ne', text: 'λ', style: { top: '29%', left: '11%', '--float-dur': '31s', '--float-delay': '-6s', '--base-opacity': '0.22' }, desktopOnly: false },
  { id: 'tk6', depth: 'near', tone: 'cyan', dir: 'sw', text: 'async', style: { top: '37%', left: '73%', '--float-dur': '20s', '--float-delay': '-13s', '--base-opacity': '0.29' }, desktopOnly: true },
  { id: 'tk7', depth: 'mid', tone: 'blue', dir: 'se', text: '( )', style: { top: '47%', left: '27%', '--float-dur': '24s', '--float-delay': '-5s', '--base-opacity': '0.25' }, desktopOnly: true },
  { id: 'tk8', depth: 'far', tone: 'silver', dir: 'nw', text: '/**/', style: { top: '49%', left: '87%', '--float-dur': '30s', '--float-delay': '-16s', '--base-opacity': '0.19' }, desktopOnly: false },
  { id: 'tk9', depth: 'mid', tone: 'cyan', dir: 'ne', text: '::', style: { top: '58%', left: '9%', '--float-dur': '23s', '--float-delay': '-8s', '--base-opacity': '0.26' }, desktopOnly: false },
  { id: 'tk10', depth: 'near', tone: 'silver', dir: 'sw', text: '===', style: { top: '60%', left: '66%', '--float-dur': '21s', '--float-delay': '-1s', '--base-opacity': '0.28' }, desktopOnly: true },
  { id: 'tk11', depth: 'far', tone: 'blue', dir: 'se', text: 'def()', style: { top: '69%', left: '47%', '--float-dur': '32s', '--float-delay': '-18s', '--base-opacity': '0.18' }, desktopOnly: true },
  { id: 'tk12', depth: 'mid', tone: 'cyan', dir: 'nw', text: '&&', style: { top: '74%', left: '89%', '--float-dur': '26s', '--float-delay': '-7s', '--base-opacity': '0.25' }, desktopOnly: false },
  { id: 'tk13', depth: 'near', tone: 'blue', dir: 'ne', text: 'await', style: { top: '79%', left: '31%', '--float-dur': '20s', '--float-delay': '-10s', '--base-opacity': '0.29' }, desktopOnly: true },
  { id: 'tk14', depth: 'far', tone: 'silver', dir: 'sw', text: '0xFF', style: { top: '88%', left: '46%', '--float-dur': '33s', '--float-delay': '-15s', '--base-opacity': '0.18' }, desktopOnly: true },
  { id: 'tk15', depth: 'mid', tone: 'cyan', dir: 'se', text: '<>', style: { top: '90%', left: '82%', '--float-dur': '24s', '--float-delay': '-3s', '--base-opacity': '0.26' }, desktopOnly: false },
  { id: 'tk16', depth: 'mid', tone: 'blue', dir: 'nw', text: 'return', style: { top: '93%', left: '4%', '--float-dur': '25s', '--float-delay': '-12s', '--base-opacity': '0.24' }, desktopOnly: false },
];

/**
 * Full-screen static programming code backdrop positioned strictly behind
 * all portfolio content at 17% opacity with zero motion or glow.
 */
export function CodeBackdropOverlay() {
  return (
    <div className="cinematic-layer layer-code-backdrop" aria-hidden="true">
      {/* Free-Floating Code Characters & Tokens Across Full Screen */}
      {CODE_TOKENS.map((token) => (
        <div
          key={token.id}
          className={`code-parallax-slot depth-${token.depth} ${
            token.desktopOnly ? 'is-desktop-only' : ''
          }`}
          style={token.style}
        >
          <span
            className={`code-floating-token depth-${token.depth} tone-${token.tone} dir-${token.dir}`}
          >
            {token.text}
          </span>
        </div>
      ))}

      {/* Free-Floating Programming Code Fragments Edge to Edge */}
      {CODE_SNIPPETS.map((item) => (
        <div
          key={item.id}
          className={`code-parallax-slot depth-${item.depth} ${
            item.desktopOnly ? 'is-desktop-only' : ''
          }`}
          style={item.style}
        >
          <code
            className={`code-floating-text depth-${item.depth} tone-${item.tone} dir-${item.dir}`}
          >
            {item.code}
          </code>
        </div>
      ))}
    </div>
  );
}
