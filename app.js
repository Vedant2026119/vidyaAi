const { useState, useEffect, useMemo, useRef } = React;

    const RGPV_BRANCHES = [
      { id: 'AIML', name: 'CSE - AI & ML', group: 'Physics' },
      { id: 'CSE', name: 'Computer Science (CSE)', group: 'Chemistry' },
      { id: 'IT', name: 'Information Technology (IT)', group: 'Chemistry' },
      { id: 'AIDS', name: 'AI & Data Science (AIDS)', group: 'Physics' },
      { id: 'ECE', name: 'Electronics & Comm. (ECE)', group: 'Physics' },
      { id: 'ME', name: 'Mechanical Engineering (ME)', group: 'Physics' },
      { id: 'CE', name: 'Civil Engineering (CE)', group: 'Chemistry' },
      { id: 'EE', name: 'Electrical Engineering (EE)', group: 'Physics' },
    ];

    const SEMESTERS_BY_YEAR = {
      '1st Year': ['1st Sem', '2nd Sem'],
      '2nd Year': ['3rd Sem', '4th Sem'],
      '3rd Year': ['5th Sem', '6th Sem'],
      '4th Year': ['7th Sem', '8th Sem'],
    };

    function toProfessionalTopicTitle(raw) {
      if (!raw) return '';
      const acronyms = new Set([
        'RGPV', 'AVL', 'BST', 'CPU', 'DFS', 'BFS', 'DBMS', 'SQL', 'ACID',
        'CNN', 'RNN', 'LSTM', 'IC', 'MOSFET', 'BJT', 'DC', 'AC', 'CAD',
        'ODE', 'PDE', 'IVP', 'BVP', 'OOP', 'HTML', 'CSS', 'HTTP', 'API',
        '1D', '2D', '3D', 'OSI', 'TCP', 'IP', 'LED', 'LASER', 'He-Ne', 'NMR', 'IR', 'UV'
      ]);
      const minor = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'in', 'of', 'with', 'via']);
      return raw
        .trim()
        .split(/\s+/)
        .map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, '');
          if (acronyms.has(clean.toUpperCase())) {
            return word.replace(clean, clean.toUpperCase());
          }
          const lower = word.toLowerCase();
          if (idx > 0 && minor.has(lower)) return lower;
          return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join(' ');
    }

    function normalizeMathSymbols(str) {
      if (!str) return '';
      return str
        .replace(/\\\(/g, '$')
        .replace(/\\\)/g, '$')
        .replace(/\\\[/g, '$$')
        .replace(/\\\]/g, '$$')
        .replace(/\\left\s*\(/g, '(')
        .replace(/\\right\s*\)/g, ')')
        .replace(/\\left\s*\[/g, '[')
        .replace(/\\right\s*\]/g, ']')
        .replace(/\\left\s*\|/g, '|')
        .replace(/\\right\s*\|/g, '|')
        .replace(/\\left\s*\\\{/g, '{')
        .replace(/\\right\s*\\\}/g, '}')
        .replace(/\\left/g, '')
        .replace(/\\right/g, '')
        .replace(/\\(?:text|mathrm|textbf|textit|textrm|mathbf|mathit|operatorname)\s*\{([^}]*)\}/g, ' $1 ')
        .replace(/\\(?:vec|hat|bar|tilde|overline)\s*\{([^}]*)\}/g, '$1')
        .replace(/\\qquad/g, '   ')
        .replace(/\\quad/g, '  ')
        .replace(/\\[,;:!]/g, ' ')
        .replace(/\\ /g, ' ')
        .replace(/\\hbar/g, 'ℏ')
        .replace(/\\psi/g, 'ψ')
        .replace(/\\Psi/g, 'Ψ')
        .replace(/\\phi/g, 'φ')
        .replace(/\\Phi/g, 'Φ')
        .replace(/\\theta/g, 'θ')
        .replace(/\\Theta/g, 'Θ')
        .replace(/\\lambda/g, 'λ')
        .replace(/\\Lambda/g, 'Λ')
        .replace(/\\pi/g, 'π')
        .replace(/\\Pi/g, 'Π')
        .replace(/\\alpha/g, 'α')
        .replace(/\\beta/g, 'β')
        .replace(/\\gamma/g, 'γ')
        .replace(/\\Gamma/g, 'Γ')
        .replace(/\\delta/g, 'δ')
        .replace(/\\Delta/g, 'Δ')
        .replace(/\\epsilon/g, 'ε')
        .replace(/\\varepsilon/g, 'ε')
        .replace(/\\mu/g, 'μ')
        .replace(/\\nu/g, 'ν')
        .replace(/\\omega/g, 'ω')
        .replace(/\\Omega/g, 'Ω')
        .replace(/\\sigma/g, 'σ')
        .replace(/\\Sigma/g, 'Σ')
        .replace(/\\tau/g, 'τ')
        .replace(/\\rho/g, 'ρ')
        .replace(/\\eta/g, 'η')
        .replace(/\\partial/g, '∂')
        .replace(/\\nabla/g, '∇')
        .replace(/\\infty/g, '∞')
        .replace(/\\int/g, '∫')
        .replace(/\\oint/g, '∮')
        .replace(/\\sum/g, '∑')
        .replace(/\\prod/g, '∏')
        .replace(/\\propto/g, '∝')
        .replace(/\\approx/g, '≈')
        .replace(/\\neq/g, '≠')
        .replace(/\\leq/g, '≤')
        .replace(/\\geq/g, '≥')
        .replace(/\\le(?![a-zA-Z])/g, '≤')
        .replace(/\\ge(?![a-zA-Z])/g, '≥')
        .replace(/\\pm/g, '±')
        .replace(/\\mp/g, '∓')
        .replace(/\\times/g, '×')
        .replace(/\\cdot/g, '·')
        .replace(/\\div/g, '÷')
        .replace(/\\rightarrow/g, '→')
        .replace(/\\to(?![a-zA-Z])/g, '→')
        .replace(/\\Rightarrow/g, '⇒')
        .replace(/\\leftrightarrow/g, '↔')
        .replace(/\\in(?![a-zA-Z])/g, '∈')
        .replace(/\\forall/g, '∀')
        .replace(/\\exists/g, '∃')
        .replace(/\\sin/g, 'sin')
        .replace(/\\cos/g, 'cos')
        .replace(/\\tan/g, 'tan')
        .replace(/\\ln/g, 'ln')
        .replace(/\\log/g, 'log')
        .replace(/\\exp/g, 'exp')
        .replace(/\\lim/g, 'lim')
        .replace(/\\max/g, 'max')
        .replace(/\\min/g, 'min')
        .replace(/\\det/g, 'det')
        .replace(/\\dots|\\ldots|\\cdots/g, '...')
        .replace(/\bdiv\s+([A-Z])\b/g, '∇ · $1')
        .replace(/\bcurl\s+([A-Z])\b/g, '∇ × $1')
        .replace(/\bgrad\s+([A-Za-z])\b/g, '∇$1')
        .replace(/\brho\b/g, 'ρ')
        .replace(/\bepsilon_0\b/g, 'ε₀')
        .replace(/\bepsilon\b/g, 'ε')
        .replace(/\bmu_0\b/g, 'μ₀')
        .replace(/-\s*d([A-Z])\s*\/\s*dt\b/g, '-∂$1/∂t')
        .replace(/\bd([A-Z])\s*\/\s*dt\b/g, '∂$1/∂t');
    }

    function extractBalancedGroup(str, startIndex) {
      if (str[startIndex] !== '{') return null;
      let depth = 0;
      for (let i = startIndex; i < str.length; i++) {
        if (str[i] === '{') depth++;
        else if (str[i] === '}') {
          depth--;
          if (depth === 0) {
            return {
              content: str.slice(startIndex + 1, i),
              endIndex: i,
            };
          }
        }
      }
      return null;
    }

    function renderMathFragment(rawExpr, keyPrefix = 'm') {
      const expr = normalizeMathSymbols(rawExpr);
      const nodes = [];
      let i = 0;

      while (i < expr.length) {
        if (expr.startsWith('\\frac', i)) {
          let cursor = i + 5;
          while (cursor < expr.length && /\s/.test(expr[cursor])) cursor++;
          const numGrp = extractBalancedGroup(expr, cursor);
          if (numGrp) {
            let denCursor = numGrp.endIndex + 1;
            while (denCursor < expr.length && /\s/.test(expr[denCursor])) denCursor++;
            const denGrp = extractBalancedGroup(expr, denCursor);
            if (denGrp) {
              nodes.push(
                <span
                  key={`${keyPrefix}-frac-${i}`}
                  className="inline-flex flex-col items-center align-middle mx-1 my-0.5 text-center leading-tight"
                >
                  <span className="px-1.5 pb-0.5 border-b border-stone-800 text-[0.92em]">
                    {renderMathFragment(numGrp.content, `${keyPrefix}-n-${i}`)}
                  </span>
                  <span className="px-1.5 pt-0.5 text-[0.92em]">
                    {renderMathFragment(denGrp.content, `${keyPrefix}-d-${i}`)}
                  </span>
                </span>
              );
              i = denGrp.endIndex + 1;
              continue;
            }
          }
        }

        if (expr.startsWith('\\sqrt', i)) {
          let cursor = i + 5;
          while (cursor < expr.length && /\s/.test(expr[cursor])) cursor++;
          const radGrp = extractBalancedGroup(expr, cursor);
          if (radGrp) {
            nodes.push(
              <span key={`${keyPrefix}-sqrt-${i}`} className="inline-flex items-center">
                <span>√</span>
                <span className="border-t border-stone-800 px-0.5">
                  {renderMathFragment(radGrp.content, `${keyPrefix}-sq-${i}`)}
                </span>
              </span>
            );
            i = radGrp.endIndex + 1;
            continue;
          }
        }

        if (expr[i] === '^' || expr[i] === '_') {
          const isSup = expr[i] === '^';
          let cursor = i + 1;
          let scriptContent = '';
          if (expr[cursor] === '{') {
            const grp = extractBalancedGroup(expr, cursor);
            if (grp) {
              scriptContent = grp.content;
              i = grp.endIndex + 1;
            } else {
              scriptContent = expr[cursor] || '';
              i = cursor + 1;
            }
          } else {
            scriptContent = expr[cursor] || '';
            i = cursor + 1;
          }
          const Tag = isSup ? 'sup' : 'sub';
          nodes.push(
            <Tag key={`${keyPrefix}-sc-${i}`} className="text-[0.74em] leading-none">
              {renderMathFragment(scriptContent, `${keyPrefix}-sci-${i}`)}
            </Tag>
          );
          continue;
        }

        if (expr[i] === '{' || expr[i] === '}') {
          i++;
          continue;
        }

        nodes.push(expr[i]);
        i++;
      }

      return <span className="inline">{nodes}</span>;
    }

    function renderInlineMathString(line, keyPrefix = 'ln') {
      if (!line) return null;
      const normalizedLine = String(line)
        .replace(/\\\(/g, '$')
        .replace(/\\\)/g, '$')
        .replace(/\\\[/g, '$')
        .replace(/\\\]/g, '$');
      const parts = normalizedLine.split(/(\$[^$]+\$)/g);
      return (
        <span className="inline">
          {parts.map((part, idx) => {
            if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
              return (
                <span
                  key={`${keyPrefix}-math-${idx}`}
                  className="font-serif italic text-stone-950 px-0.5"
                >
                  {renderMathFragment(part.slice(1, -1), `${keyPrefix}-mf-${idx}`)}
                </span>
              );
            }
            const hasRawMath = /\\(?:frac|sqrt|hbar|psi|Psi|phi|Phi|theta|Theta|lambda|Lambda|pi|Pi|alpha|beta|gamma|Gamma|delta|Delta|epsilon|varepsilon|mu|nu|omega|Omega|sigma|Sigma|tau|rho|eta|partial|nabla|infty|int|oint|sum|prod|propto|approx|neq|leq|geq|le|ge|pm|mp|times|cdot|div|rightarrow|to|Rightarrow|leftrightarrow|in|forall|exists|sin|cos|tan|ln|log|exp|lim|text|mathrm|mathbf|vec|hat|bar)|\b(?:div|curl|grad|rho|epsilon|mu_0)\b|[A-Za-z0-9)\]}]\s*\^\s*(?:\{[^}]+\}|[A-Za-z0-9+-]+)|[A-Za-z0-9)\]}]\s*_\s*(?:\{[^}]+\}|[A-Za-z0-9]+)/.test(
              part
            );
            const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
            return (
              <span key={`${keyPrefix}-txt-${idx}`} className="inline">
                {boldParts.map((bp, bIdx) => {
                  if (bp.startsWith('**') && bp.endsWith('**') && bp.length > 4) {
                    const innerBold = bp.slice(2, -2);
                    return (
                      <strong key={`${keyPrefix}-b-${idx}-${bIdx}`} className="font-extrabold text-stone-900">
                        {hasRawMath
                          ? renderMathFragment(innerBold, `${keyPrefix}-bmf-${idx}-${bIdx}`)
                          : innerBold}
                      </strong>
                    );
                  }
                  return (
                    <React.Fragment key={`${keyPrefix}-t-${idx}-${bIdx}`}>
                      {hasRawMath
                        ? renderMathFragment(bp, `${keyPrefix}-rmf-${idx}-${bIdx}`)
                        : bp}
                    </React.Fragment>
                  );
                })}
              </span>
            );
          })}
        </span>
      );
    }

    function decodeEscapes(t) {
      return String(t).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    }

    function MockPaper({ onSolve }) {
      const [paper, setPaper] = useState(null);
      const [code, setCode] = useState('BT-102');
      const make = () => {
        const seen = new Set();
        const pool = (RGPV_SUBJECT_BANK[code].papers || [])
          .flatMap((p) => p.questions.map((q) => ({ ...q, session: p.session })))
          .map((q) => ({ q, r: Math.random() }))
          .sort((a, b) => a.r - b.r)
          .map((x) => x.q)
          .filter((q) => !seen.has(q.text) && seen.add(q.text))
          .slice(0, 16)
          .sort((a, b) => a.unit.localeCompare(b.unit));
        setPaper(pool);
      };
      return (
        <div className="bg-white text-stone-900 rounded-3xl border border-amber-200 p-5 mb-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-black">RGPV Mock Paper</div>
            <select value={code} onChange={(e) => { setCode(e.target.value); setPaper(null); }} className="px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white">
              <option value="BT-102">Maths-I (BT-102)</option>
              <option value="BT-201">Engineering Physics (BT-201)</option>
              <option value="BT-203">Basic Mechanical Engg. (BT-203)</option>
              <option value="BT-205">Basic Computer Engg. (BT-205)</option>
            </select>
            <button onClick={make} className="px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold cursor-pointer">
              {paper ? 'Naya Paper Banayein' : 'Mock Paper Banayein'}
            </button>
          </div>
          {paper && (
            <div className="space-y-3">
              <div className="text-xs font-bold text-stone-600">Max Marks: 70 • Time: 3 Hours • Attempt any five questions. All carry equal marks.</div>
              {paper.map((q, i) => (
                <div key={q.id} className="text-sm border-t border-amber-100 pt-2">
                  <strong>{i % 2 === 0 ? `Q.${i / 2 + 1} (a)` : '(b)'}</strong> [7M] <MathRichText text={q.text} inline />
                  <button onClick={() => onSolve(q, q.unit, q.topic)} className="ml-2 text-xs font-bold text-orange-700 underline cursor-pointer">Answer</button>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    function MathRichText({ text, inline = false }) {
      if (!text) return null;
      text = decodeEscapes(text);
      if (!inline && text.includes('```')) {
        return (
          <div className="space-y-2">
            {text.split(/```[a-zA-Z+#]*[ \t]*\n?/).map((part, i) =>
              i % 2 ? (
                <pre key={i} style={{ fontFamily: 'Consolas, Menlo, monospace', lineHeight: 1.35, whiteSpace: 'pre' }} className="p-3 rounded-xl bg-stone-900 text-amber-100 text-xs overflow-x-auto">{part.replace(/\s+$/, '')}</pre>
              ) : (
                <MathRichText key={i} text={part} />
              )
            )}
          </div>
        );
      }
      if (inline) {
        return renderInlineMathString(text, 'inl');
      }

      const blockSegments = String(text).split(/(\$\$[\s\S]*?\$\$)/g);
      return (
        <div className="space-y-2 text-xs sm:text-sm text-stone-800 leading-relaxed">
          {blockSegments.map((seg, sIdx) => {
            const trimmed = seg.trim();
            if (!trimmed) return null;
            if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
              const innerEq = trimmed.slice(2, -2).trim();
              return (
                <div
                  key={`eq-${sIdx}`}
                  className="my-2.5 py-2.5 px-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-center font-serif text-sm sm:text-base text-stone-950 overflow-x-auto"
                >
                  {renderMathFragment(innerEq, `eqf-${sIdx}`)}
                </div>
              );
            }

            const lines = seg.split('\n').filter((l) => l.trim().length > 0);
            return lines.map((line, lIdx) => {
              const cleanLine = line.trim();
              if (cleanLine.startsWith('- ') || cleanLine.startsWith('• ')) {
                return (
                  <div key={`li-${sIdx}-${lIdx}`} className="flex items-start gap-2 pl-2">
                    <span className="text-orange-600 font-black mt-0.5">•</span>
                    <div className="flex-1">
                      {renderInlineMathString(cleanLine.slice(2), `li-${sIdx}-${lIdx}`)}
                    </div>
                  </div>
                );
              }
              return (
                <p key={`p-${sIdx}-${lIdx}`}>
                  {renderInlineMathString(cleanLine, `p-${sIdx}-${lIdx}`)}
                </p>
              );
            });
          })}
        </div>
      );
    }

    function RGPVExamDiagramCard({ topicName, questionText }) {
      const combined = `${topicName || ''} ${questionText || ''}`.toLowerCase();

      if (/potential box|1d box|schrodinger/.test(combined)) {
        return (
          <div className="my-3 p-3.5 rounded-2xl bg-white border border-amber-200 shadow-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-orange-700 mb-2">
              Neat Labeled Diagram — Particle in a 1D Infinite Potential Well
            </div>
            <svg viewBox="0 0 420 175" className="w-full max-w-md mx-auto h-auto">
              <line x1="115" y1="22" x2="115" y2="145" stroke="#1c1917" strokeWidth="2.5" />
              <line x1="305" y1="22" x2="305" y2="145" stroke="#1c1917" strokeWidth="2.5" />
              <line x1="75" y1="145" x2="345" y2="145" stroke="#1c1917" strokeWidth="2" />
              <text x="72" y="42" fontSize="11" fontWeight="bold" fill="#b45309">V = ∞</text>
              <text x="313" y="42" fontSize="11" fontWeight="bold" fill="#b45309">V = ∞</text>
              <text x="190" y="138" fontSize="11" fontWeight="bold" fill="#15803d">V(x) = 0</text>
              <text x="103" y="162" fontSize="11" fontWeight="bold" fill="#1c1917">x = 0</text>
              <text x="294" y="162" fontSize="11" fontWeight="bold" fill="#1c1917">x = L</text>
              <path d="M 115 115 Q 210 65 305 115" fill="none" stroke="#ea580c" strokeWidth="2.2" />
              <text x="200" y="82" fontSize="10" fontWeight="bold" fill="#ea580c">n = 1 (ψ₁)</text>
              <path d="M 115 62 Q 162 28 210 62 T 305 62" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 2" />
              <text x="200" y="34" fontSize="10" fontWeight="bold" fill="#2563eb">n = 2 (ψ₂)</text>
            </svg>
          </div>
        );
      }

      return null;
    }

    const RGPV_SUBJECT_BANK = {
      'BT-201': {
        code: 'BT-201',
        name: 'Engineering Physics',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Quantum Mechanics',
            weightage: 22,
            topics: [
              { name: 'Time-dependent and Time-independent Schrodinger Wave Equation', priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Heisenberg Uncertainty Principle & Applications', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
              { name: 'Particle in 1D Potential Box & Eigenvalues', priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Wave Optics',
            weightage: 20,
            topics: [
              { name: "Newton's Rings Experiment for Wavelength Determination", priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
              { name: 'Michelson Interferometer & Fringe Formation', priority: 'Medium', weightage: 6, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Fraunhofer Diffraction & Diffraction Grating', priority: 'High', weightage: 6, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'LASER & Optical Fiber',
            weightage: 20,
            topics: [
              { name: 'Einstein Coefficients & Population Inversion', priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: 'Ruby Laser and He-Ne Laser Construction & Working', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
              { name: 'Optical Fiber Acceptance Angle & Numerical Aperture', priority: 'Medium', weightage: 5, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Electromagnetism & Dielectrics',
            weightage: 20,
            topics: [
              { name: "Maxwell's Equations in Differential and Integral Form", priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
              { name: 'Poynting Vector & Poynting Theorem', priority: 'High', weightage: 6, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.6 (a) [7M]' },
              { name: 'Dielectric Polarization Mechanisms & Clausius-Mossotti', priority: 'Medium', weightage: 5, askedCount: 2, janDecCount: 1, mayJuneCount: 1, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Solid State & Superconductivity',
            weightage: 18,
            topics: [
              { name: 'Hall Effect & Determination of Carrier Concentration', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Meissner Effect, Type-I & Type-II Superconductors', priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
              { name: 'Kronig-Penney Model & Band Theory of Solids', priority: 'Medium', weightage: 5, askedCount: 2, janDecCount: 1, mayJuneCount: 1, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-201)',
            questions: [
              { id: 'bt201-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Long Answer', topic: 'Particle in 1D Potential Box & Eigenvalues', text: 'Derive Time-Independent Schrodinger Wave Equation and find energy eigenvalues for a particle in a 1D Potential Box of width $L$.' },
              { id: 'bt201-d25-2', unit: 'Unit 01', qNo: 'Q.1 (b)', marks: 7, section: 'Numerical + Theory', topic: 'Heisenberg Uncertainty Principle & Applications', text: 'State Heisenberg Uncertainty Principle and prove that a free electron cannot exist inside the atomic nucleus.' },
              { id: 'bt201-d25-3', unit: 'Unit 03', qNo: 'Q.4 (a)', marks: 7, section: 'Derivation', topic: 'Einstein Coefficients & Population Inversion', text: 'Derive the relation between Einstein $A$ and $B$ coefficients and explain population inversion.' },
            ],
          },
          {
            session: 'RGPV June-2025 (BT-201)',
            questions: [
              { id: 'bt201-j25-1', unit: 'Unit 02', qNo: 'Q.2 (b)', marks: 7, section: 'Derivation', topic: "Newton's Rings Experiment for Wavelength Determination", text: "Explain the formation of Newton's rings in reflected light and derive the expression for wavelength $\\lambda$." },
              { id: 'bt201-j25-2', unit: 'Unit 04', qNo: 'Q.5 (b)', marks: 7, section: 'Derivation', topic: "Maxwell's Equations in Differential and Integral Form", text: "Write all four Maxwell's equations in differential and integral forms with physical significance." },
            ],
          },
        ],
      },
      'BT-102': {
        code: 'BT-102',
        name: 'Engineering Mathematics - I',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Calculus & Improper Integrals',
            weightage: 22,
            topics: [
              { name: "Rolle's Theorem, Lagrange's & Cauchy's Mean Value Theorems", priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: "Maclaurin's and Taylor's Series Expansion", priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
              { name: 'Beta and Gamma Functions & Their Relation', priority: 'High', weightage: 7, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Sequences and Series',
            weightage: 18,
            topics: [
              { name: "Convergence of Infinite Series: D'Alembert's Ratio & Cauchy's Root Test", priority: 'High', weightage: 9, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Fourier Series for Periodic Functions & Half-Range Expansions', priority: 'High', weightage: 9, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Multivariable Calculus (Differentiation)',
            weightage: 20,
            topics: [
              { name: "Partial Differentiation & Euler's Theorem on Homogeneous Functions", priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: 'Jacobians & Properties of Jacobians', priority: 'Medium', weightage: 6, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
              { name: "Maxima and Minima of Functions of Two Variables (Lagrange's Method)", priority: 'High', weightage: 6, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Multivariable Calculus (Integration)',
            weightage: 20,
            topics: [
              { name: 'Double Integrals & Change of Order of Integration', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
              { name: 'Triple Integrals & Volume Calculation', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Matrices & Linear Algebra',
            weightage: 20,
            topics: [
              { name: 'Rank of a Matrix & Consistency of Linear Equations', priority: 'High', weightage: 7, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem', priority: 'High', weightage: 8, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
              { name: 'Diagonalization of Matrices', priority: 'Medium', weightage: 5, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-102)',
            questions: [
              { id: 'bt102-d25-1', unit: 'Unit 01', qNo: 'Q.2 (a)', marks: 7, section: 'Proof + Numerical', topic: 'Beta and Gamma Functions & Their Relation', text: 'Prove the relation $B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$ and evaluate $\\int_0^\\infty x^4 e^{-x^2} dx$.' },
              { id: 'bt102-d25-2', unit: 'Unit 05', qNo: 'Q.7 (b)', marks: 7, section: 'Matrix Proof', topic: 'Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem', text: 'State Cayley-Hamilton Theorem and find the eigenvalues and eigenvectors of a $3 \\times 3$ symmetric matrix.' },
            ],
          },
        ],
      },
      'BT-202': {
        code: 'BT-202',
        name: 'Engineering Mathematics - II',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Ordinary Differential Equations I',
            weightage: 20,
            topics: [
              { name: 'Exact Differential Equations & Integrating Factors', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: "Linear & Bernoulli's Differential Equations", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Ordinary Differential Equations II',
            weightage: 20,
            topics: [
              { name: 'Higher Order Linear ODEs with Constant Coefficients', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
              { name: 'Method of Variation of Parameters', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Partial Differential Equations',
            weightage: 20,
            topics: [
              { name: "Lagrange's Linear Partial Differential Equations", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
              { name: "Charpit's Method for Non-Linear PDEs", priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.4 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Functions of Complex Variable',
            weightage: 20,
            topics: [
              { name: 'Analytic Functions & Cauchy-Riemann Equations', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
              { name: "Cauchy's Integral Theorem & Residue Theorem", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.6 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Vector Calculus',
            weightage: 20,
            topics: [
              { name: 'Gradient, Divergence, Curl & Directional Derivative', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: "Gauss Divergence, Stokes' & Green's Theorems", priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV June-2025 (BT-202)',
            questions: [
              { id: 'bt202-j25-1', unit: 'Unit 04', qNo: 'Q.6 (a)', marks: 7, section: 'Proof', topic: 'Analytic Functions & Cauchy-Riemann Equations', text: 'Derive the Cauchy-Riemann equations in Cartesian form for an analytic function $f(z) = u + iv$.' },
            ],
          },
        ],
      },
      'BT-203': {
        code: 'BT-203',
        name: 'Basic Mechanical Engineering (BME)',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Materials & Measurement',
            weightage: 18,
            topics: [
              { name: 'Classification of Engineering Materials & Iron-Carbon Diagram', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Vernier Caliper, Micrometer & Sine Bar Principles', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Fluids & Hydraulic Machines',
            weightage: 20,
            topics: [
              { name: "Bernoulli's Theorem & Venturimeter", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Working Principle of Centrifugal Pump & Pelton Turbine', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Thermodynamics & Steam Boilers',
            weightage: 22,
            topics: [
              { name: 'First & Second Laws of Thermodynamics and Carnot Cycle', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Babcock & Wilcox Boiler and Cochran Boiler', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Internal Combustion Engines',
            weightage: 22,
            topics: [
              { name: 'Otto Cycle and Diesel Cycle Air Standard Efficiency', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Four-Stroke vs Two-Stroke Petrol & Diesel Engines', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Refrigeration & Air Conditioning',
            weightage: 18,
            topics: [
              { name: 'Vapour Compression Refrigeration System (VCRS)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Psychrometric Properties & Window Air Conditioner', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-203)',
            questions: [
              { id: 'bt203-d25-1', unit: 'Unit 04', qNo: 'Q.7 (a)', marks: 7, section: 'Derivation', topic: 'Otto Cycle and Diesel Cycle Air Standard Efficiency', text: 'Draw P-V and T-S diagrams of Otto Cycle and derive its air standard efficiency.' },
            ],
          },
        ],
      },
      'BT-204': {
        code: 'BT-204',
        name: 'Basic Civil Engineering & Mechanics',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Building Materials & Construction',
            weightage: 20,
            topics: [
              { name: 'Properties & Tests of Bricks, Cement and Concrete', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Types of Foundations & Stone/Brick Masonry', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Surveying & Positioning',
            weightage: 20,
            topics: [
              { name: 'Chain Surveying, Prismatic Compass & Whole Circle Bearing', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Dumpy Level, Rise & Fall Method and Height of Instrument', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Mapping & Sensing',
            weightage: 18,
            topics: [
              { name: 'Contour Lines, Characteristics & Uses of Contours', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Principles of Remote Sensing & EDM', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Forces & Equilibrium',
            weightage: 22,
            topics: [
              { name: "Lami's Theorem & Resolution of Coplanar Concurrent Forces", priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Support Reactions in Simply Supported & Overhanging Beams', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Centroid & Moment of Inertia',
            weightage: 20,
            topics: [
              { name: 'Centroid of Composite Plane Laminas (T, I, L Sections)', priority: 'High', weightage: 10, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Parallel & Perpendicular Axis Theorems for Moment of Inertia', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-204)',
            questions: [
              { id: 'bt204-d25-1', unit: 'Unit 04', qNo: 'Q.7 (a)', marks: 7, section: 'Theorem + Numerical', topic: "Lami's Theorem & Resolution of Coplanar Concurrent Forces", text: "State and prove Lami's Theorem and list its conditions of applicability." },
            ],
          },
        ],
      },
      'BT-101': {
        code: 'BT-101',
        name: 'Engineering Chemistry',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Water Analysis & Treatment',
            weightage: 22,
            topics: [
              { name: 'Hardness of Water, EDTA Method & Numericals', priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Zeolite Process, Ion-Exchange & Boiler Troubles (Scale & Sludge)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Fuels & Combustion',
            weightage: 20,
            topics: [
              { name: 'Proximate & Ultimate Analysis of Coal and Dulong Formula', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Bomb Calorimeter & Knocking / Octane-Cetane Number', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Lubricants & Mechanism',
            weightage: 18,
            topics: [
              { name: 'Thick-Film, Thin-Film & Extreme Pressure Lubrication Mechanisms', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
              { name: 'Viscosity Index, Flash & Fire Point, Cloud & Pour Point', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.5 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Polymers & Polymerization',
            weightage: 20,
            topics: [
              { name: 'Addition vs Condensation Polymerization & Bakelite / Nylon-6,6', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
              { name: 'Conducting Polymers & Biodegradable Polymers', priority: 'Medium', weightage: 10, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Phase Rule & Spectroscopy',
            weightage: 20,
            topics: [
              { name: 'Gibbs Phase Rule & One-Component Water System', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: 'Principles of UV-Visible and IR Spectroscopy', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-101)',
            questions: [
              { id: 'bt101-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Analytical', topic: 'Hardness of Water, EDTA Method & Numericals', text: 'Explain the EDTA complexometric method for determining total, permanent and temporary hardness of water.' },
            ],
          },
        ],
      },
      'BT-103': {
        code: 'BT-103',
        name: 'English for Communication',
        credits: 3,
        units: [
          {
            unit: 'Unit 01',
            title: 'Identifying Common Errors in Writing',
            weightage: 20,
            topics: [
              { name: 'Subject-Verb Agreement, Tenses & Prepositions', priority: 'High', weightage: 12, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Articles, Modifiers & Redundancy Correction', priority: 'Medium', weightage: 8, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Vocabulary Building & Comprehension',
            weightage: 20,
            topics: [
              { name: 'Prefixes, Suffixes, Synonyms, Antonyms & One-Word Substitution', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (a) [7M]' },
              { name: 'Reading Comprehension & Precis Writing', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.2 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Communication Fundamentals',
            weightage: 20,
            topics: [
              { name: '7 Cs of Effective Communication & Verbal/Non-Verbal Barriers', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.4 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Developing Writing Skills',
            weightage: 20,
            topics: [
              { name: 'Paragraph Structure, Cohesive Devices & Technical Definitions', priority: 'High', weightage: 20, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.6 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Business Correspondence',
            weightage: 20,
            topics: [
              { name: 'Formal Business Letters, Job Application, Resume & Technical Report Writing', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-103)',
            questions: [
              { id: 'bt103-d25-1', unit: 'Unit 03', qNo: 'Q.4 (a)', marks: 7, section: 'Theory', topic: '7 Cs of Effective Communication & Verbal/Non-Verbal Barriers', text: 'Discuss the 7 Cs of effective communication and explain major organizational barriers.' },
            ],
          },
        ],
      },
      'BT-104': {
        code: 'BT-104',
        name: 'Basic Electrical & Electronics Engg.',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'DC Circuits & Network Theorems',
            weightage: 22,
            topics: [
              { name: "Kirchhoff's Laws, Superposition & Thevenin's Theorem", priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Star-Delta Transformation & Mesh/Nodal Analysis', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'AC Circuits & Resonance',
            weightage: 20,
            topics: [
              { name: 'Series RLC Circuit, Phasor Diagram & Resonance', priority: 'High', weightage: 12, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
              { name: 'Three-Phase Star and Delta Connections', priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Transformers & Magnetic Circuits',
            weightage: 20,
            topics: [
              { name: 'Single-Phase Transformer EMF Equation, Losses & Efficiency', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Electrical Machines',
            weightage: 18,
            topics: [
              { name: 'DC Motor Working Principle & Three-Phase Induction Motor', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Digital Electronics & Semiconductor Devices',
            weightage: 20,
            topics: [
              { name: 'PN Junction Diode, Half-Wave & Full-Wave Rectifiers', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
              { name: "Logic Gates, De Morgan's Theorems & Half/Full Adders", priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-104)',
            questions: [
              { id: 'bt104-d25-1', unit: 'Unit 03', qNo: 'Q.5 (a)', marks: 7, section: 'Derivation', topic: 'Single-Phase Transformer EMF Equation, Losses & Efficiency', text: 'Derive the EMF equation of a single-phase transformer and explain core and copper losses.' },
            ],
          },
        ],
      },
      'BT-105': {
        code: 'BT-105',
        name: 'Engineering Graphics',
        credits: 3,
        units: [
          {
            unit: 'Unit 01',
            title: 'Scales & Conic Sections',
            weightage: 20,
            topics: [
              { name: 'Plain Scale, Diagonal Scale & Representative Fraction (RF)', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
              { name: 'Construction of Ellipse, Parabola, Hyperbola & Cycloid', priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Projection of Points & Straight Lines',
            weightage: 22,
            topics: [
              { name: 'Lines Inclined to Both HP and VP & True Length Determination', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.3 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Projection of Planes & Solids',
            weightage: 22,
            topics: [
              { name: 'Projection of Prisms, Pyramids, Cylinder & Cone Inclined to HP/VP', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Section of Solids & Development of Surfaces',
            weightage: 18,
            topics: [
              { name: 'True Shape of Section & Lateral Surface Development', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [14M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Isometric Projection & AutoCAD',
            weightage: 18,
            topics: [
              { name: 'Isometric View vs Isometric Projection & Basic CAD Commands', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (BT-105)',
            questions: [
              { id: 'bt105-d25-1', unit: 'Unit 01', qNo: 'Q.1 (a)', marks: 7, section: 'Drawing', topic: 'Plain Scale, Diagonal Scale & Representative Fraction (RF)', text: 'Define Representative Fraction (RF) and differentiate between Plain Scale and Diagonal Scale.' },
            ],
          },
        ],
      },
      'CS-303': {
        code: 'CS-303',
        name: 'Data Structures & Algorithms',
        credits: 4,
        units: [
          {
            unit: 'Unit 01',
            title: 'Arrays, Stacks & Queues',
            weightage: 20,
            topics: [
              { name: 'Infix to Postfix Conversion Using Stack & Circular Queue', priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 02',
            title: 'Linked Lists',
            weightage: 20,
            topics: [
              { name: 'Singly, Doubly & Circular Linked List Insertion/Deletion', priority: 'High', weightage: 20, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 03',
            title: 'Trees & Balanced Search Trees',
            weightage: 22,
            topics: [
              { name: 'Binary Search Tree (BST) & AVL Tree Rotations (LL, RR, LR, RL)', priority: 'High', weightage: 22, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 04',
            title: 'Graphs & Shortest Path Algorithms',
            weightage: 20,
            topics: [
              { name: "BFS, DFS, Dijkstra's Algorithm & Kruskal/Prim MST", priority: 'High', weightage: 20, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
            ],
          },
          {
            unit: 'Unit 05',
            title: 'Sorting & Hashing',
            weightage: 18,
            topics: [
              { name: 'Quick Sort, Merge Sort, Heap Sort & Collision Resolution', priority: 'High', weightage: 18, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
            ],
          },
        ],
        papers: [
          {
            session: 'RGPV Dec-2025 (CS-303)',
            questions: [
              { id: 'cs303-d25-1', unit: 'Unit 03', qNo: 'Q.5 (a)', marks: 7, section: 'Algorithm', topic: 'Binary Search Tree (BST) & AVL Tree Rotations (LL, RR, LR, RL)', text: 'Explain all four AVL tree rotations (LL, RR, LR, RL) with a step-by-step insertion example.' },
            ],
          },
        ],
      },
    };

    function findBestRGPVLecture(subjectCode, topicName) {
      const combined = `${subjectCode || ''} ${topicName || ''}`.toLowerCase();
      if (/schrodinger|potential box|quantum|uncertainty/.test(combined)) {
        return {
          title: 'Schrodinger Wave Equation & Particle in 1D Box — RGPV Engineering Physics',
          videoId: 'Qe5WT22-AO8',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/laser|einstein|fiber|ruby|he-ne/.test(combined)) {
        return {
          title: 'Einstein Coefficients, Ruby & He-Ne Laser — RGPV Physics',
          videoId: 'oZp53g-C1mY',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/newton|interfer|diffraction|grating/.test(combined)) {
        return {
          title: "Newton's Rings & Diffraction Grating — RGPV Wave Optics",
          videoId: '8uG60_S3fT4',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/maxwell|poynting|dielectric/.test(combined)) {
        return {
          title: "Maxwell's Equations & Poynting Theorem — RGPV Physics",
          videoId: 'K40lNL3KsJ4',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      if (/beta|gamma|euler|matrix|eigen|cayley|series|fourier/.test(combined)) {
        return {
          title: 'Engineering Mathematics Complete RGPV Unit Revision',
          videoId: 'WUvTyaaNkzM',
          playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
        };
      }
      return {
        title: `${subjectCode || 'RGPV'} — ${toProfessionalTopicTitle(topicName || 'Concept Lecture')}`,
        videoId: 'Qe5WT22-AO8',
        playlistUrl: 'https://www.youtube.com/@EdvaraOfficial/playlists',
      };
    }

    function buildTextbookRGPVSolution({ subjectCode, topicName, questionText, marks, userDraft }) {
      const cleanTopic = toProfessionalTopicTitle(topicName || 'Core RGPV Concept');
      const m = marks || 7;
      const combined = `${topicName || ''} ${questionText || ''}`.toLowerCase();

      if (/potential box|1d box/.test(combined)) {
        return {
          verdict: userDraft ? 'Evaluated & Model RGPV Answer Provided' : 'RGPV Textbook Model Answer',
          scoreLabel: `${m}/${m} Marks Format`,
          definitionSection:
            'A particle confined inside a one-dimensional infinite potential well (1D potential box) of width $L$ experiences zero potential energy inside the box ($0 < x < L$) and infinitely high rigid walls at the boundaries ($x = 0$ and $x = L$). Because the particle cannot escape the rigid walls, its wave function vanishes at the boundaries, leading to discrete quantized energy eigenvalues.',
          formulaBox: 'E_n = \\frac{n^2 h^2}{8 m L^2} = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2}, \\quad n = 1, 2, 3, ...',
          detailedSections: [
            {
              heading: '1. Time-Independent Schrodinger Wave Equation',
              content:
                'For a particle of mass $m$ moving along the $x$-axis with total energy $E$ and potential energy $V(x)$, the Time-Independent Schrodinger Wave Equation is:\n$$\\frac{d^2 \\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V(x))\\psi = 0$$\nInside the box ($0 < x < L$), the potential energy is $V(x) = 0$, so the equation simplifies to:\n$$\\frac{d^2 \\psi}{dx^2} + k^2 \\psi = 0 \\quad \\text{where} \\quad k^2 = \\frac{2mE}{\\hbar^2}$$\n**Where:**\n- $\\psi(x)$ = Spatial wave function of the particle\n- $m$ = Mass of the microscopic particle\n- $\\hbar = \\frac{h}{2\\pi}$ = Reduced Planck constant',
            },
            {
              heading: '2. General Solution & Boundary Conditions',
              content:
                'The general solution of the second-order differential equation is:\n$$\\psi(x) = A \\sin(kx) + B \\cos(kx)$$\nApplying the first boundary condition $\\psi(0) = 0$ at $x = 0$:\n$$0 = A \\sin(0) + B \\cos(0) \\Rightarrow B = 0$$\nApplying the second boundary condition $\\psi(L) = 0$ at $x = L$:\n$$A \\sin(kL) = 0 \\Rightarrow kL = n\\pi \\Rightarrow k = \\frac{n\\pi}{L} \\quad (n = 1, 2, 3, ...)$$',
            },
            {
              heading: '3. Energy Eigenvalues & Normalized Wave Function',
              content:
                'Equating the two expressions for $k^2$ yields the quantized energy levels:\n$$\\left(\\frac{n\\pi}{L}\\right)^2 = \\frac{2mE_n}{\\hbar^2} \\Rightarrow E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}$$\nUsing the normalization condition $\\int_0^L |\\psi_n(x)|^2 dx = 1$, we obtain $A = \\sqrt{\\frac{2}{L}}$, so the normalized eigenfunction is:\n$$\\psi_n(x) = \\sqrt{\\frac{2}{L}} \\sin\\left(\\frac{n\\pi x}{L}\\right)$$',
            },
          ],
          conclusion:
            'Thus, the energy of a particle trapped in a 1D potential box is quantized ($E_n \\propto n^2$) and possesses a non-zero minimum zero-point energy $E_1 = \\frac{h^2}{8mL^2}$ for $n = 1$.',
        };
      }

      return {
        verdict: userDraft ? 'Evaluated & Model RGPV Answer Provided' : 'RGPV Textbook Model Answer',
        scoreLabel: `${m}/${m} Marks Format`,
        definitionSection: `**${cleanTopic}** (${subjectCode}) is a fundamental principle in the RGPV B.Tech syllabus. It defines the governing physical/mathematical relationship, boundary conditions, and engineering significance required to solve standard university examination problems on this topic.`,
        formulaBox: '\\text{Governing Relation for } ' + cleanTopic,
        detailedSections: [
          {
            heading: `1. Fundamental Principle & Theoretical Setup of ${cleanTopic}`,
            content: `Consider the standard system configuration associated with **${cleanTopic}**. Under ideal operating and boundary assumptions:\n- All state variables remain continuous and single-valued across the domain.\n- Conservation laws and constitutive relations govern the system response.\n- Standard SI units and sign conventions are maintained throughout the analysis.`,
          },
          {
            heading: '2. Mathematical Formulation & Step-by-Step Derivation',
            content: `Starting from the foundational governing law for **${cleanTopic}**, applying the boundary/initial conditions and simplifying algebraic terms yields the standard analytical expression used in RGPV numericals and theoretical proofs.`,
          },
          {
            heading: '3. Key Engineering Applications & Exam Highlights',
            content: `- Directly applied in designing and analyzing practical engineering systems in **${subjectCode}**.\n- Always draw a neat, properly labeled diagram and highlight final expressions inside a box to secure full ${m}/${m} marks in RGPV semester exams.`,
          },
        ],
        conclusion: `Hence, **${cleanTopic}** establishes the complete theoretical and mathematical foundation required for RGPV university examination problems.`,
      };
    }

    async function callGeminiWithRetry(promptText, systemInstructionText, responseSchema = null) {
      if (!window.puter) throw new Error('Puter load nahi hua, internet check karein');
      let prompt = promptText;
      if (responseSchema) prompt += '\n\nReply with raw JSON only, matching this schema: ' + JSON.stringify(responseSchema);
      let res;
      try {
        res = await window.puter.ai.chat(
          [{ role: 'system', content: systemInstructionText }, { role: 'user', content: prompt }],
          { model: 'claude-haiku-4-5' }
        );
      } catch (e) {
        throw new Error(e?.error?.message || e?.message || e?.msg || 'Puter sign in ya credit ki dikkat');
      }
      const c = res?.message?.content;
      let text = Array.isArray(c) ? c.map((x) => x.text || '').join('') : String(c || '');
      if (responseSchema) text = (text.match(/[\[{][\s\S]*[\]}]/) || [text])[0];
      if (!text) throw new Error('AI se khali jawab aaya');
      return text;
    }

    const RGPV_FULL_SCHEME_CATALOG = {
      AIML: {
        '3rd Sem': [
          { code: 'AL-301', name: 'Technical Communication', credits: 3, u1: 'Technical Communication Fundamentals', u2: 'Interpersonal & Cross-Cultural Skills', u3: 'Technical Reports & Research Writing', u4: 'Interviews, GD & Presentations', u5: 'Advanced Grammar & Phonetics' },
          { code: 'AL-302', name: 'Introduction to Probability & Statistics', credits: 4, u1: 'Probability Spaces & Random Variables', u2: 'Expectation, Variance & Generating Functions', u3: 'Joint Distributions & Central Limit Theorem', u4: 'Binomial, Poisson & Normal Distributions', u5: 'Curve Fitting & Hypothesis Testing' },
          { code: 'AL-303', name: 'Data Structures', credits: 4, u1: 'Arrays, Complexity & Asymptotic Notations', u2: 'Stacks, Queues & Linked Lists', u3: 'Binary Search Trees, AVL & B-Trees', u4: 'Graph Traversals, MST & Shortest Path', u5: 'Sorting Techniques & Hashing' },
          { code: 'AL-304', name: 'Artificial Intelligence', credits: 4, u1: 'AI Agents, State Space & Heuristic Search (A*, AO*)', u2: 'Knowledge Representation & Predicate Logic', u3: 'Probabilistic Reasoning & Bayesian Networks', u4: 'Game Playing, Minimax & Alpha-Beta Pruning', u5: 'Expert Systems & Natural Language Processing' },
          { code: 'AL-305', name: 'Object Oriented Programming & Methodology', credits: 4, u1: 'OOP Paradigm & Object Modeling', u2: 'Encapsulation, Abstraction & Classes', u3: 'Inheritance, Association & Aggregation', u4: 'Polymorphism, Virtual & Friend Functions', u5: 'Exception Handling, Multithreading & Collections' },
        ],
        '4th Sem': [
          { code: 'AL-401', name: 'Discrete Structure & Linear Algebra', credits: 4, u1: 'Set Theory, Relations & Functions', u2: 'Groups, Rings & Algebraic Structures', u3: 'Propositional & First-Order Logic', u4: 'Graph Theory, Planar Graphs & Trees', u5: 'Vector Spaces, Eigenvalues & Linear Transformations' },
          { code: 'AL-402', name: 'Analysis & Design of Algorithms', credits: 4, u1: 'Asymptotic Analysis, Recurrences & Divide-Conquer', u2: 'Greedy Algorithms (Huffman, Kruskal, Dijkstra)', u3: 'Dynamic Programming (0/1 Knapsack, LCS, Floyd)', u4: 'Backtracking & Branch-and-Bound (TSP, N-Queens)', u5: 'NP-Completeness, P, NP & Approximation Algorithms' },
          { code: 'AL-403', name: 'Software Engineering', credits: 4, u1: 'SDLC Models (Waterfall, Spiral, Agile & Scrum)', u2: 'Requirements Engineering & SRS Documentation', u3: 'Software Design, Coupling, Cohesion & UML', u4: 'Software Testing (Black-Box, White-Box & Metrics)', u5: 'Software Maintenance, SCM & Quality Assurance' },
          { code: 'AL-404', name: 'Computer Organization & Architecture', credits: 4, u1: 'CPU Organization, Bus Transfer & Control Unit', u2: 'Computer Arithmetic & Floating-Point Operations', u3: 'I/O Organization, DMA, PCI & USB Interfaces', u4: 'Memory Hierarchy, Cache Mapping & Virtual Memory', u5: 'Pipelining, Vector & Multiprocessor Architectures' },
          { code: 'AL-405', name: 'Machine Learning', credits: 4, u1: 'ML Foundations, Hypothesis Space & Cross-Validation', u2: 'Artificial Neural Networks & Backpropagation', u3: 'Decision Trees, Naive Bayes & SVM', u4: 'Unsupervised Learning, K-Means & PCA', u5: 'Reinforcement Learning & Experiment Evaluation' },
        ],
        '5th Sem': [
          { code: 'AL-501', name: 'Operating Systems', credits: 4, u1: 'OS Architecture, Process Scheduling & Threads', u2: 'File Systems, Directory & Disk Scheduling', u3: 'Process Synchronization, Semaphores & Deadlocks', u4: 'Memory Management, Paging & Page Replacement', u5: 'Distributed OS, Protection & Linux Case Study' },
          { code: 'AL-502', name: 'Database Management Systems', credits: 4, u1: 'DBMS Architecture, Data Models & ER Diagrams', u2: 'Relational Algebra, Calculus & SQL Queries', u3: 'Normalization (1NF, 2NF, 3NF, BCNF) & Dependencies', u4: 'Transactions, ACID, Concurrency & Recovery', u5: 'Query Optimization, Indexing & PL/SQL Triggers' },
          { code: 'AL-503', name: 'Information Retrieval & Web Mining', credits: 3, u1: 'Boolean, Vector Space & Probabilistic IR Models', u2: 'Text Indexing, Compression & Ranking Algorithms', u3: 'Web Crawling, PageRank & Link Analysis', u4: 'Collaborative Filtering & Recommender Systems', u5: 'Semantic Web & Evaluation Metrics (Precision/Recall)' },
          { code: 'AL-504', name: 'Deep Learning', credits: 3, u1: 'Perceptrons, Activation Functions & Gradient Descent', u2: 'Deep Feedforward Networks & Regularization', u3: 'Convolutional Neural Networks (CNN) Architectures', u4: 'Recurrent Neural Networks (RNN, LSTM, GRU)', u5: 'Autoencoders, GANs & Attention Mechanisms' },
        ],
        '6th Sem': [
          { code: 'AL-601', name: 'Theory of Computation', credits: 4, u1: 'Finite Automata (DFA, NFA) & Minimization', u2: 'Regular Expressions, Pumping Lemma & Mealy/Moore', u3: 'Context-Free Grammars, CNF, GNF & Ambiguity', u4: 'Pushdown Automata (PDA) & Context-Free Languages', u5: 'Turing Machines, Halting Problem & Decidability' },
          { code: 'AL-602', name: 'Computer Networks', credits: 4, u1: 'OSI & TCP/IP Reference Models & Physical Media', u2: 'Data Link Layer, Framing, CRC & Sliding Window', u3: 'MAC Sublayer, ALOHA, CSMA/CD & Ethernet', u4: 'Network Layer, IPv4/IPv6, Subnetting & Routing', u5: 'Transport & Application Layers (TCP, UDP, DNS, HTTP)' },
          { code: 'AL-603', name: 'Image & Video Processing', credits: 3, u1: 'Digital Image Representation & Histogram Equalization', u2: 'Image Segmentation, Edge Detection (Canny, Sobel)', u3: 'Object Motion, Optical Flow & Kalman Filtering', u4: 'Robotic Localization & Feature Matching (ORB/SIFT)', u5: 'Image Restoration, Compression & Morphological Ops' },
          { code: 'AL-604', name: 'Natural Language Processing', credits: 3, u1: 'Morphological Analysis, Stemming & POS Tagging', u2: 'N-Gram Language Models & Smoothing Techniques', u3: 'Syntactic Parsing, CFGs & Dependency Trees', u4: 'Word Embeddings (Word2Vec, GloVe) & Semantics', u5: 'Transformers, Sentiment Analysis & Machine Translation' },
        ],
        '7th Sem': [
          { code: 'AL-701', name: 'Computer Vision', credits: 4, u1: 'Image Formation, Filtering & Geometric Transforms', u2: 'Feature Extraction, Hough Transform & Alignment', u3: 'Segmentation (GrabCut), Stereo Depth & Calibration', u4: 'Image Gradients, Object Recognition & Deep Vision', u5: '3D Scene Reconstruction & Video Analytics' },
          { code: 'AL-702', name: 'Advance Machine Learning', credits: 3, u1: 'Ensemble Learning, Bagging, Boosting & XGBoost', u2: 'Kernel Methods, Gaussian Processes & Bayesian ML', u3: 'Dimensionality Reduction & Manifold Learning', u4: 'Probabilistic Graphical Models & HMM', u5: 'Deep Reinforcement Learning, MDP & Q-Learning' },
          { code: 'AL-703', name: 'Compiler Design', credits: 3, u1: 'Compiler Phases, Lexical Analysis & Finite Automata', u2: 'Top-Down & Bottom-Up Parsing (LL, SLR, LALR)', u3: 'Syntax-Directed Translation & Type Checking', u4: 'Intermediate Code Generation & Runtime Storage', u5: 'Code Optimization, Basic Blocks & Flow Graphs' },
        ],
        '8th Sem': [
          { code: 'AL-801', name: 'Business Intelligence & Analytics', credits: 4, u1: 'BI Architecture, Data Warehousing & Star Schema', u2: 'ETL Pipelines, OLAP Operations & Data Cubes', u3: 'Predictive Modeling, Regression & Time-Series', u4: 'KPI Dashboards, Decision Support & Visualization', u5: 'Enterprise BI Case Studies & Governance' },
          { code: 'AL-802', name: 'Blockchain Technologies', credits: 3, u1: 'Cryptographic Hash Functions, Merkle Trees & Signatures', u2: 'Bitcoin Architecture, Mining & Proof-of-Work', u3: 'Consensus Algorithms (PoS, PBFT, Raft)', u4: 'Ethereum, Smart Contracts & Solidity Basics', u5: 'Hyperledger Fabric & Enterprise Blockchain Use Cases' },
          { code: 'AL-803', name: 'Internet of Things (IoT)', credits: 3, u1: 'IoT Architecture, Smart Sensors & Actuators', u2: 'IoT Communication Protocols (MQTT, CoAP, Zigbee)', u3: 'Edge Computing, Arduino & Raspberry Pi Interfacing', u4: 'Cloud Platforms for IoT & Data Analytics', u5: 'IoT Security, Privacy & Smart City Applications' },
        ],
      },
      CSE: {
        '3rd Sem': [
          { code: 'ES-301', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Energy Resources, Sustainability & Storage Systems', u2: 'Ecosystems, Food Webs & Ecological Pyramids', u3: 'Biodiversity Conservation & Hotspots of India', u4: 'Air, Water, Soil & Noise Pollution Control', u5: 'Climate Change, Ozone Depletion & Environmental Acts' },
          { code: 'CS-302', name: 'Discrete Structure', credits: 4, u1: 'Set Theory, Relations, Functions & Mathematical Induction', u2: 'Propositional Logic, Quantifiers & Proof Techniques', u3: 'Algebraic Structures, Groups, Rings & Lattices', u4: 'Graph Theory, Euler/Hamiltonian Paths & Planar Graphs', u5: 'Combinatorics, Recurrence Relations & Generating Functions' },
          { code: 'CS-303', name: 'Data Structure', credits: 4, u1: 'Arrays, Stacks & Infix-to-Postfix Conversion', u2: 'Singly, Doubly & Circular Linked Lists', u3: 'Binary Search Trees (BST) & AVL Rotations', u4: 'Graphs, BFS, DFS, Dijkstra & Kruskal/Prim MST', u5: 'Quick Sort, Merge Sort, Heap Sort & Hashing' },
          { code: 'CS-304', name: 'Digital Systems', credits: 4, u1: 'Number Systems, Boolean Algebra & K-Map Simplification', u2: 'Combinational Circuits (Adders, Multiplexers, Decoders)', u3: 'Sequential Circuits, Flip-Flops, Registers & Counters', u4: 'A/D & D/A Converters and Logic Families (TTL, CMOS)', u5: 'Semiconductor Memories (ROM, RAM, PLA, PAL)' },
          { code: 'CS-305', name: 'Object Oriented Programming & Methodology', credits: 4, u1: 'OOP Concepts vs Procedural Programming', u2: 'Classes, Objects, Constructors & Destructors', u3: 'Inheritance Types & Access Specifiers', u4: 'Compile-Time & Run-Time Polymorphism, Virtual Functions', u5: 'Templates, Exception Handling & File Streams' },
        ],
        '4th Sem': [
          { code: 'BT-401', name: 'Mathematics - III', credits: 4, u1: 'Numerical Methods: Newton-Raphson & Interpolation', u2: 'Numerical Integration (Trapezoidal, Simpson) & Gauss Elimination', u3: 'Numerical Solution of ODEs (Runge-Kutta 4th Order)', u4: 'Laplace & Inverse Laplace Transforms and Convolution', u5: 'Probability Distributions (Binomial, Poisson, Normal)' },
          { code: 'CS-402', name: 'Analysis & Design of Algorithms', credits: 4, u1: 'Asymptotic Notations, Master Theorem & Divide-Conquer', u2: 'Greedy Method (Knapsack, Job Sequencing, Huffman)', u3: 'Dynamic Programming (Matrix Chain, Floyd-Warshall)', u4: 'Backtracking & Branch-and-Bound Algorithms', u5: 'NP-Hard, NP-Complete Problems & Cook’s Theorem' },
          { code: 'CS-403', name: 'Software Engineering', credits: 4, u1: 'Software Process Models (Waterfall, RAD, Spiral, Agile)', u2: 'Requirement Elicitation, DFD & SRS Standards', u3: 'Architectural Design, Modularity & Cohesion/Coupling', u4: 'Software Testing Strategies & Cyclomatic Complexity', u5: 'COCOMO Cost Estimation, SQA & Configuration Management' },
          { code: 'CS-404', name: 'Computer Organization & Architecture', credits: 4, u1: 'Register Transfer, Bus Architecture & Instruction Cycle', u2: 'Hardwired vs Microprogrammed Control Unit', u3: 'Booth’s Multiplication & Floating-Point Arithmetic', u4: 'Cache Memory Mapping, Virtual Memory & Page Tables', u5: 'Instruction Pipelining, Hazards & Parallel Processing' },
          { code: 'CS-405', name: 'Operating Systems', credits: 4, u1: 'OS Structures, System Calls & Process States', u2: 'CPU Scheduling Algorithms (FCFS, SJF, Round Robin)', u3: 'Critical Section, Semaphores & Banker’s Deadlock Algorithm', u4: 'Paging, Segmentation & Page Replacement (FIFO, LRU)', u5: 'File Allocation, Disk Scheduling (SCAN/C-SCAN) & Security' },
        ],
        '5th Sem': [
          { code: 'CS-501', name: 'Theory of Computation', credits: 4, u1: 'Deterministic & Non-Deterministic Finite Automata', u2: 'Regular Expressions, Arden’s Theorem & Pumping Lemma', u3: 'Context-Free Grammars, Derivation Trees & Simplification', u4: 'Pushdown Automata & Equivalence with CFG', u5: 'Turing Machines, Church’s Thesis & Undecidability' },
          { code: 'CS-502', name: 'Database Management Systems', credits: 4, u1: 'Three-Schema Architecture, Data Independence & ER Model', u2: 'Relational Model, Keys, Integrity Constraints & SQL', u3: 'Functional Dependencies & Normal Forms (1NF–BCNF)', u4: 'Transaction States, ACID, Two-Phase Locking & Timestamps', u5: 'Log-Based Recovery, B+ Tree Indexing & Query Optimization' },
          { code: 'CS-503', name: 'Data Analytics / Cyber Security', credits: 3, u1: 'Descriptive & Inferential Statistics, Hypothesis Testing', u2: 'Big Data Ecosystem, Hadoop & HDFS Architecture', u3: 'MapReduce Programming & Spark Processing', u4: 'Clustering (K-Means, Hierarchical) & Association Rules', u5: 'Cyber Laws (IT Act 2000), Firewalls & Network Security' },
          { code: 'CS-504', name: 'Internet & Web Technology', credits: 3, u1: 'Web Architecture, HTTP/HTTPS & HTML5 Semantics', u2: 'CSS3 Responsive Layouts, Flexbox & Grid', u3: 'Client-Side JavaScript, DOM Manipulation & Events', u4: 'XML, DTD, XML Schema & XSLT Transformations', u5: 'Server-Side Scripting (PHP/Servlets) & Database Connectivity' },
        ],
        '6th Sem': [
          { code: 'CS-601', name: 'Machine Learning', credits: 4, u1: 'Supervised vs Unsupervised Learning & Linear Regression', u2: 'Logistic Regression, Naive Bayes & Decision Trees (ID3)', u3: 'Support Vector Machines (SVM) & Kernel Tricks', u4: 'Artificial Neural Networks, Perceptron & Backpropagation', u5: 'K-Means Clustering, PCA & Model Evaluation Metrics' },
          { code: 'CS-602', name: 'Computer Networks', credits: 4, u1: 'Network Topologies, OSI & TCP/IP Protocol Suites', u2: 'Error Detection (CRC, Hamming) & Flow Control Protocols', u3: 'Medium Access Control, CSMA/CD, CSMA/CA & VLANs', u4: 'IP Addressing, CIDR, Routing (RIP, OSPF, BGP)', u5: 'TCP Congestion Control, UDP, DNS, SMTP & HTTP' },
          { code: 'CS-603', name: 'Compiler Design', credits: 3, u1: 'Lexical Analysis, Input Buffering & Token Recognition', u2: 'Context-Free Grammars, LL(1) & LR Parsers (SLR, LALR)', u3: 'Syntax-Directed Definitions & Attribute Grammars', u4: 'Three-Address Code & Symbol Table Management', u5: 'DAG, Peephole & Loop Code Optimization Techniques' },
          { code: 'CS-604', name: 'Project Management', credits: 3, u1: 'Project Life Cycle, Feasibility & Stakeholder Analysis', u2: 'Work Breakdown Structure (WBS) & Network Scheduling', u3: 'PERT & CPM Critical Path Analysis and Crashing', u4: 'Risk Management, Resource Allocation & Earned Value', u5: 'Agile Project Governance & Quality Audits' },
        ],
        '7th Sem': [
          { code: 'CS-701', name: 'Software Architectures', credits: 4, u1: 'Software Architecture Styles (Layered, Pipe-Filter, MVC)', u2: 'Architecture Description Languages (ADLs) & UML Views', u3: 'Middleware Technologies (RMI, CORBA, REST, JMS)', u4: 'Architecture Evaluation Methods (ATAM & CBAM)', u5: 'Microservices, Cloud-Native Design & Documentation' },
          { code: 'CS-702', name: 'Deep & Reinforcement Learning / Big Data', credits: 3, u1: 'Deep Neural Networks, Optimization (Adam) & Dropout', u2: 'CNNs, Transfer Learning & Sequence Models (LSTM)', u3: 'Markov Decision Processes, Value & Policy Iteration', u4: 'Q-Learning, Deep Q-Networks (DQN) & Policy Gradients', u5: 'Distributed Big Data Pipelines & Real-Time Streaming' },
          { code: 'CS-703', name: 'Cryptography & Information Security', credits: 3, u1: 'Number Theory, Euclid’s Algorithm & Euler’s Theorem', u2: 'Symmetric Ciphers: DES, AES & Block Cipher Modes', u3: 'Asymmetric Cryptography: RSA & Diffie-Hellman Exchange', u4: 'Cryptographic Hash Functions (SHA), MAC & Digital Signatures', u5: 'Kerberos, PGP, IPSec, SSL/TLS & Web Security' },
        ],
        '8th Sem': [
          { code: 'CS-801', name: 'Internet of Things (IoT)', credits: 4, u1: 'IoT Reference Architecture, Sensors & Smart Actuators', u2: 'M2M & IoT Protocols (MQTT, CoAP, 6LoWPAN, BLE)', u3: 'Embedded Platforms (Arduino, Raspberry Pi) & Edge Nodes', u4: 'Cloud Integration, Data Ingestion & IoT Analytics', u5: 'IoT Security Challenges & Industrial IoT Case Studies' },
          { code: 'CS-802', name: 'Cloud Computing', credits: 3, u1: 'Cloud Models (IaaS, PaaS, SaaS) & Deployment Types', u2: 'Virtualization, Hypervisors (Type-1/Type-2) & Containers', u3: 'Cloud Storage (HDFS, Dynamo, S3) & MapReduce', u4: 'SLA Management, Load Balancing & Auto-Scaling', u5: 'Cloud Security, Multi-Tenancy & OpenStack Architecture' },
          { code: 'CS-803', name: 'Image Processing & Computer Vision', credits: 3, u1: 'Image Sampling, Quantization & Spatial Filtering', u2: 'Frequency Domain Filtering (DFT) & Image Enhancement', u3: 'Segmentation, Thresholding & Morphological Operations', u4: 'Feature Descriptors, Object Recognition & Hough Transform', u5: 'Video Tracking & Deep Vision Applications' },
        ],
      },
      IT: {
        '3rd Sem': [
          { code: 'ES-301', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Energy Systems, Renewable Sources & Sustainability', u2: 'Ecosystem Structure, Food Chains & Energy Flow', u3: 'Biodiversity Conservation & Environmental Ethics', u4: 'Pollution Control (Air, Water, Soil & Solid Waste)', u5: 'Global Warming, Acid Rain & Environmental Legislation' },
          { code: 'IT-302', name: 'Discrete Structure', credits: 4, u1: 'Sets, Relations, Functions & Pigeonhole Principle', u2: 'Propositional Logic, Inference Rules & Induction', u3: 'Groups, Subgroups, Cosets & Boolean Lattices', u4: 'Graph Theory, Trees, Coloring & Planar Graphs', u5: 'Permutations, Combinations & Recurrence Relations' },
          { code: 'IT-303', name: 'Data Structure', credits: 4, u1: 'Asymptotic Complexity, Arrays & Sparse Matrices', u2: 'Stacks, Queues, Circular Queues & Linked Lists', u3: 'Binary Trees, BST, AVL Trees & Heap Operations', u4: 'Graph Representations, BFS, DFS & Shortest Paths', u5: 'Internal/External Sorting & Hash Table Collision Handling' },
          { code: 'IT-304', name: 'Object Oriented Programming & Methodology', credits: 4, u1: 'Object-Oriented Thinking & Class Diagrams', u2: 'Encapsulation, Constructors & Operator Overloading', u3: 'Single, Multiple & Multilevel Inheritance', u4: 'Dynamic Binding, Virtual Functions & Interfaces', u5: 'Exception Handling, Multithreading & Generics' },
          { code: 'IT-305', name: 'Digital Circuits & System', credits: 4, u1: 'Boolean Laws, K-Maps & Quine-McCluskey Method', u2: 'Combinational Logic: Multiplexers, Encoders & Adders', u3: 'Flip-Flops, Synchronous/Asynchronous Counters & Shift Registers', u4: 'Multivibrators (IC-555) & ADC/DAC Converters', u5: 'Digital Modulation Basics (PCM, BPSK) & Memories' },
        ],
        '4th Sem': [
          { code: 'BT-401', name: 'Mathematics - III', credits: 4, u1: 'Root Finding & Finite Difference Interpolation', u2: 'Numerical Differentiation, Integration & Linear Systems', u3: 'Runge-Kutta & Predictor-Corrector Methods for ODEs', u4: 'Laplace Transforms & Solution of Differential Equations', u5: 'Probability Theory & Standard Distributions' },
          { code: 'IT-402', name: 'Computer Architecture', credits: 4, u1: 'CPU Datapath, Bus Organization & Addressing Modes', u2: 'Control Unit Design (Hardwired & Microprogrammed)', u3: 'Arithmetic Logic Unit & IEEE-754 Floating Point', u4: 'Cache Memory, Associative Mapping & Virtual Memory', u5: 'Pipelining, I/O Interfaces & Parallel Architectures' },
          { code: 'IT-403', name: 'Analysis & Design of Algorithms', credits: 4, u1: 'Algorithm Analysis, Recurrences & Divide-and-Conquer', u2: 'Greedy Strategy (MST, Shortest Path, Fractional Knapsack)', u3: 'Dynamic Programming (0/1 Knapsack, Optimal BST)', u4: 'Backtracking & Branch-and-Bound Problem Solving', u5: 'NP-Completeness & Reduction Techniques' },
          { code: 'IT-404', name: 'Analog & Digital Communication', credits: 4, u1: 'Signals, Spectra, Fourier Transform & Linear Systems', u2: 'Amplitude Modulation (AM, DSB-SC, SSB) & Demodulation', u3: 'Frequency & Phase Modulation (FM/PM) & PLL', u4: 'Sampling Theorem, PAM, PWM, PPM & TDM', u5: 'PCM, Quantization Noise, Companding & Line Coding' },
          { code: 'IT-405', name: 'Database Management System', credits: 4, u1: 'DBMS Concepts, ER Modeling & Relational Mapping', u2: 'Relational Algebra, SQL Joins, Views & Subqueries', u3: 'Functional Dependencies & Database Normalization', u4: 'Transaction Concurrency Control & Deadlock Recovery', u5: 'File Organization, Indexing & Distributed Databases' },
        ],
        '5th Sem': [
          { code: 'IT-501', name: 'Operating System', credits: 4, u1: 'OS Evolution, Kernel Structures & Process Control', u2: 'CPU Scheduling & Inter-Process Communication', u3: 'Synchronization, Monitors & Deadlock Avoidance', u4: 'Virtual Memory, Demand Paging & Thrashing', u5: 'File Systems, I/O Scheduling & Linux Administration' },
          { code: 'IT-502', name: 'Computer Networks', credits: 4, u1: 'OSI/TCP-IP Models, Switching & Transmission Media', u2: 'Data Link Framing, Sliding Window & Error Control', u3: 'LAN Standards (IEEE 802.3, 802.11) & Switching', u4: 'IPv4/IPv6 Subnetting, NAT & Routing Algorithms', u5: 'TCP Flow/Congestion Control, DNS, HTTP & SMTP' },
          { code: 'IT-503', name: 'Theory of Computation', credits: 3, u1: 'DFA, NFA, Epsilon-NFA & Equivalence Proofs', u2: 'Regular Grammars, Regular Expressions & Pumping Lemma', u3: 'Context-Free Grammars, Parse Trees & Normal Forms', u4: 'Pushdown Automata & Deterministic PDA', u5: 'Turing Machines, Recursive Languages & Decidability' },
          { code: 'IT-504', name: 'Java Programming & Web Technologies', credits: 3, u1: 'JVM Architecture, OOP in Java & Packages', u2: 'Multithreading, Synchronization & Exception Handling', u3: 'Collections Framework, JDBC & Networking Sockets', u4: 'HTML5, CSS3, JavaScript & XML Processing', u5: 'Servlets, JSP & MVC Web Application Development' },
        ],
        '6th Sem': [
          { code: 'IT-601', name: 'Computer Graphics & Multimedia', credits: 4, u1: 'Display Devices, DDA & Bresenham Line/Circle Algorithms', u2: '2D Geometric Transformations, Windowing & Clipping', u3: '3D Transformations, Projections & Bezier/B-Spline Curves', u4: 'Illumination Models, Shading & Hidden Surface Removal', u5: 'Multimedia Compression (JPEG, MPEG) & Animation' },
          { code: 'IT-602', name: 'Wireless & Mobile Computing', credits: 4, u1: 'Cellular Architecture, Frequency Reuse & Handoff', u2: 'GSM, GPRS, CDMA & 4G/5G Network Architectures', u3: 'Mobile IP, Tunneling & Ad-Hoc Routing (AODV, DSR)', u4: 'Mobile Transport Layer (I-TCP, S-TCP, M-TCP)', u5: 'Mobile OS, Android Architecture & Wireless Security' },
          { code: 'IT-603', name: 'Compiler Design', credits: 3, u1: 'Lexical Analyzer, Regular Expressions & LEX', u2: 'Top-Down (LL) & Bottom-Up (LR/LALR) Parsing', u3: 'Syntax-Directed Translation & Intermediate Code', u4: 'Runtime Environment & Activation Records', u5: 'Code Generation & Loop Optimization' },
          { code: 'IT-604', name: 'Software Engineering', credits: 3, u1: 'Agile, Scrum, XP & Waterfall Process Models', u2: 'SRS Engineering, Use-Case & Sequence Modeling', u3: 'Software Architecture, Design Patterns & UI Design', u4: 'Unit, Integration, System & Automated Testing', u5: 'Software Metrics, Risk & Quality Management' },
        ],
        '7th Sem': [
          { code: 'IT-701', name: 'Soft Computing', credits: 4, u1: 'Fuzzy Sets, Membership Functions & Fuzzy Relations', u2: 'Fuzzy Inference Systems (Mamdani & Sugeno)', u3: 'Artificial Neural Networks, Hebbian & Backpropagation', u4: 'Genetic Algorithms: Selection, Crossover & Mutation', u5: 'Hybrid Neuro-Fuzzy & Swarm Intelligence Systems' },
          { code: 'IT-702', name: 'Cloud Computing', credits: 3, u1: 'Cloud Service & Deployment Models and Elasticity', u2: 'Server, Storage & Network Virtualization', u3: 'Distributed File Systems & MapReduce Frameworks', u4: 'Cloud Resource Scheduling & Fault Tolerance', u5: 'Identity Management, Cloud Security & Compliance' },
          { code: 'IT-703', name: 'Data Mining & Warehousing', credits: 3, u1: 'Data Warehouse Architecture, Star & Snowflake Schemas', u2: 'OLAP Operations, Data Cleaning & Dimensionality Reduction', u3: 'Classification (Decision Trees, Bayesian, KNN)', u4: 'Association Rule Mining (Apriori & FP-Growth)', u5: 'Clustering (K-Means, DBSCAN) & Outlier Detection' },
        ],
        '8th Sem': [
          { code: 'IT-801', name: 'Information Security', credits: 4, u1: 'Security Principles, Attacks & Classical Ciphers', u2: 'Symmetric Key Cryptography (DES, AES)', u3: 'Public Key Infrastructure, RSA & Elliptic Curve Crypto', u4: 'Message Authentication, Hashing & Digital Certificates', u5: 'Firewalls, Intrusion Detection (IDS) & Cyber Forensics' },
          { code: 'IT-802', name: 'Data Science & Big Data', credits: 3, u1: 'Data Science Lifecycle, Exploratory Analysis & Visualization', u2: 'Statistical Inference, Regression & Predictive Analytics', u3: 'Hadoop Ecosystem, YARN & Apache Spark', u4: 'NoSQL Databases (MongoDB, Cassandra) & Streaming', u5: 'Scalable Machine Learning & Ethics in Data Science' },
          { code: 'IT-803', name: 'Internet of Things', credits: 3, u1: 'IoT Architecture, Smart Devices & Sensor Interfacing', u2: 'IoT Connectivity (Wi-Fi, LoRaWAN, MQTT, CoAP)', u3: 'Microcontrollers, Embedded Linux & Edge Analytics', u4: 'IoT Cloud Platforms & REST APIs', u5: 'IoT Security & Smart Healthcare/Agriculture Systems' },
        ],
      },
      AIDS: {
        '3rd Sem': [
          { code: 'AD-301', name: 'Technical Communication', credits: 3, u1: 'Communication Process, Clarity & Technical Style', u2: 'Interpersonal & Organizational Communication', u3: 'Technical Reports, Proposals & Research Papers', u4: 'Resume Writing, Interviews & Group Discussions', u5: 'Advanced Grammar, Vocabulary & Presentation Skills' },
          { code: 'AD-302', name: 'Probability & Statistics for Data Science', credits: 4, u1: 'Probability Axioms, Bayes’ Theorem & Random Variables', u2: 'Discrete & Continuous Probability Distributions', u3: 'Joint Distributions, Covariance & Correlation', u4: 'Sampling Distributions & Central Limit Theorem', u5: 'Hypothesis Testing (t, F, Chi-Square) & ANOVA' },
          { code: 'AD-303', name: 'Data Structures', credits: 4, u1: 'Arrays, Complexity Analysis & Sparse Representations', u2: 'Stacks, Queues & Linked List Applications', u3: 'Binary Search Trees, AVL & Multi-Way B-Trees', u4: 'Graph Algorithms (BFS, DFS, Dijkstra, MST)', u5: 'Sorting Algorithms & Hashing Techniques' },
          { code: 'AD-304', name: 'Artificial Intelligence', credits: 4, u1: 'Intelligent Agents & Uninformed/Informed Search', u2: 'Constraint Satisfaction & Adversarial Search (Minimax)', u3: 'Propositional & First-Order Logic Inference', u4: 'Knowledge Representation, Frames & Ontologies', u5: 'Reasoning Under Uncertainty & Planning' },
          { code: 'AD-305', name: 'Object Oriented Programming & Methodology', credits: 4, u1: 'OOP Principles & UML Class Modeling', u2: 'Classes, Objects, Encapsulation & Constructors', u3: 'Inheritance Hierarchies & Composition', u4: 'Polymorphism, Abstract Classes & Interfaces', u5: 'Exception Handling, Multithreading & File I/O' },
        ],
        '4th Sem': [
          { code: 'BT-401', name: 'Mathematics - III', credits: 4, u1: 'Numerical Solution of Algebraic & Transcendental Equations', u2: 'Interpolation & Numerical Integration Methods', u3: 'Numerical Solution of Ordinary Differential Equations', u4: 'Laplace Transforms & Applications to IVPs', u5: 'Linear Algebra & Eigenvalue Problems' },
          { code: 'AD-402', name: 'Database Management System', credits: 4, u1: 'Database Architecture, ER Modeling & Relational Schema', u2: 'Relational Algebra, SQL Queries & Views', u3: 'Functional Dependencies & Normalization (1NF–BCNF)', u4: 'Transaction Processing, ACID & Concurrency Control', u5: 'Crash Recovery, Indexing & NoSQL Overview' },
          { code: 'AD-403', name: 'Software Engineering', credits: 4, u1: 'SDLC Process Models & Agile Frameworks', u2: 'Requirements Analysis & SRS Specification', u3: 'Software Architecture, Modular Design & UML', u4: 'Verification, Validation & Automated Testing', u5: 'Project Estimation, Risk & Quality Assurance' },
          { code: 'AD-404', name: 'Analysis & Design of Algorithms', credits: 4, u1: 'Asymptotic Analysis & Divide-and-Conquer Algorithms', u2: 'Greedy Algorithms & Minimum Spanning Trees', u3: 'Dynamic Programming & Shortest Path Algorithms', u4: 'Backtracking & Branch-and-Bound Search', u5: 'Complexity Classes (P, NP, NP-Complete)' },
          { code: 'AD-405', name: 'Introduction to Data Science', credits: 4, u1: 'Data Science Ecosystem, Data Wrangling & Cleaning', u2: 'Exploratory Data Analysis (EDA) & Visualization', u3: 'Feature Engineering, Scaling & Selection', u4: 'Linear/Logistic Regression & Classification Models', u5: 'Model Validation, Bias-Variance & Data Storytelling' },
        ],
        '5th Sem': [
          { code: 'AD-501', name: 'Theory of Computation', credits: 4, u1: 'Finite Automata (DFA/NFA) & Regular Languages', u2: 'Regular Expressions & Pumping Lemma', u3: 'Context-Free Grammars, CNF & GNF', u4: 'Pushdown Automata & Parsing', u5: 'Turing Machines, Halting Problem & Complexity' },
          { code: 'AD-502', name: 'Machine Learning', credits: 4, u1: 'Supervised Learning, Linear Models & Gradient Descent', u2: 'Clustering (K-Means, Hierarchical, DBSCAN, GMM)', u3: 'Decision Trees, Random Forests, Naive Bayes & SVM', u4: 'Dimensionality Reduction (PCA, Kernel PCA, t-SNE)', u5: 'PAC Learning Theory & Model Evaluation' },
          { code: 'AD-503', name: 'Computer Organization & Architecture', credits: 3, u1: 'Processor Organization, Instruction Formats & Addressing', u2: 'Arithmetic Circuits & Floating-Point Units', u3: 'Memory Hierarchy, Cache & Virtual Memory', u4: 'I/O Subsystems, Interrupts & DMA', u5: 'Instruction Pipelining & GPU/Parallel Accelerators' },
          { code: 'AD-504', name: 'Operations Research', credits: 3, u1: 'Linear Programming Formulation & Simplex Method', u2: 'Duality Theory & Sensitivity Analysis', u3: 'Transportation & Assignment Optimization Problems', u4: 'Project Scheduling with PERT & CPM', u5: 'Queuing Theory & Dynamic Programming' },
        ],
        '6th Sem': [
          { code: 'AD-601', name: 'Deep Learning', credits: 4, u1: 'Biological & Artificial Neurons, Backpropagation', u2: 'Optimization Algorithms (SGD, Momentum, Adam)', u3: 'Convolutional Neural Networks (CNN) & Architectures', u4: 'Sequence Modeling: RNN, Bidirectional RNN & LSTM', u5: 'Transformers, Attention & Generative Models' },
          { code: 'AD-602', name: 'Computer Networks', credits: 4, u1: 'Layered Network Architecture, OSI & TCP/IP', u2: 'Data Link Protocols, Framing & Error Detection', u3: 'MAC Protocols, Ethernet & Wireless LANs', u4: 'IP Addressing, Routing Protocols & Multicast', u5: 'Transport Layer (TCP/UDP) & Application Protocols' },
          { code: 'AD-603', name: 'Data Mining & Warehousing', credits: 3, u1: 'Data Warehousing, ETL & Dimensional Modeling', u2: 'OLAP Servers, Cubes & Query Performance', u3: 'Data Preprocessing, Discretization & Reduction', u4: 'Association Mining (Apriori, FP-Growth) & Classification', u5: 'Cluster Analysis (BIRCH, CURE) & Web Mining' },
          { code: 'AD-604', name: 'Digital Image Processing', credits: 3, u1: 'Image Acquisition, Sampling & Pixel Relationships', u2: 'Intensity Transformations & Histogram Processing', u3: 'Spatial & Frequency Domain Image Filtering', u4: 'Image Compression (JPEG) & Morphological Operations', u5: 'Edge Detection, Segmentation & Object Recognition' },
        ],
        '7th Sem': [
          { code: 'AD-701', name: 'AI for Computer Vision', credits: 4, u1: 'Image Processing Primitives & Linear Filtering', u2: 'Feature Detection, Matching (ORB/SIFT) & Alignment', u3: 'Image Segmentation (GraphCut) & Camera Calibration', u4: 'Object Detection, Pose Estimation & Deep Vision', u5: 'Stereo Vision & 3D Depth Reconstruction' },
          { code: 'AD-702', name: 'Predictive Analytics / Cloud Computing', credits: 3, u1: 'Predictive Modeling Workflow & Feature Selection', u2: 'Time-Series Forecasting (ARIMA, SARIMA)', u3: 'Discriminant Analysis & Ensemble Classifiers', u4: 'Cloud Virtualization & Scalable ML Deployment', u5: 'Model Monitoring, Drift & Cloud Security' },
          { code: 'AD-703', name: 'Data Visualization', credits: 3, u1: 'Visual Perception, Grammar of Graphics & Design', u2: 'Exploratory Plots, Heatmaps & Multivariate Visuals', u3: 'Geospatial Visualization & Choropleth Maps', u4: 'Interactive Dashboards (Matplotlib, Seaborn, Plotly)', u5: 'Executive Storytelling with Data' },
        ],
        '8th Sem': [
          { code: 'AD-801', name: 'Big Data Analytics', credits: 4, u1: 'Big Data Characteristics, Hadoop & HDFS', u2: 'MapReduce, YARN & Hive Data Warehousing', u3: 'Apache Spark RDDs, DataFrames & MLlib', u4: 'Real-Time Stream Processing (Kafka & Spark Streaming)', u5: 'Graph Analytics & Enterprise Big Data Case Studies' },
          { code: 'AD-802', name: 'Natural Language Processing', credits: 3, u1: 'Text Normalization, Tokenization & Language Models', u2: 'Part-of-Speech Tagging & Named Entity Recognition', u3: 'Constituency & Dependency Parsing', u4: 'Distributed Word Representations & Sequence Models', u5: 'Large Language Models, QA & Summarization' },
          { code: 'AD-803', name: 'AI Ethics & Explainable AI', credits: 3, u1: 'Fairness, Bias Detection & Algorithmic Accountability', u2: 'Interpretable Models vs Post-Hoc Explanations', u3: 'LIME, SHAP & Feature Attribution Methods', u4: 'Privacy-Preserving AI & Federated Learning', u5: 'AI Governance, Regulations & Safety Standards' },
        ],
      },
      ECE: {
        '3rd Sem': [
          { code: 'BT-301', name: 'Mathematics - III', credits: 4, u1: 'Numerical Methods for Equations & Interpolation', u2: 'Numerical Integration & Simultaneous Linear Equations', u3: 'Numerical Solution of Differential Equations', u4: 'Laplace Transforms & Inverse Laplace Transforms', u5: 'Fourier Transforms & Probability Distributions' },
          { code: 'EC-302', name: 'Electronic Measurement & Instrumentation', credits: 4, u1: 'Measurement Errors, Standards & Static/Dynamic Characteristics', u2: 'AC/DC Bridges (Wheatstone, Maxwell, Schering, Wien)', u3: 'Cathode Ray Oscilloscope (CRO) & Digital Storage Oscilloscope', u4: 'Transducers (LVDT, Strain Gauge, Thermocouple, RTD)', u5: 'Digital Voltmeters, Signal Generators & Spectrum Analyzers' },
          { code: 'EC-303', name: 'Digital System Design', credits: 4, u1: 'Boolean Algebra, K-Map & Quine-McCluskey Minimization', u2: 'Combinational Circuits (Mux, Demux, Encoders, Adders)', u3: 'Flip-Flops, Counters, Shift Registers & FSM Design', u4: 'Logic Families (TTL, ECL, CMOS) & Noise Margin', u5: 'Semiconductor Memories, FPGA & Verilog HDL Basics' },
          { code: 'EC-304', name: 'Electronic Devices', credits: 4, u1: 'Semiconductor Physics, Drift, Diffusion & Continuity Eq.', u2: 'PN Junction Diode, Zener Diode & Rectifier Circuits', u3: 'BJT Construction, Characteristics, Biasing & Stability', u4: 'JFET & MOSFET Construction, Characteristics & Biasing', u5: 'Optoelectronic Devices (LED, Photodiode, Solar Cell)' },
          { code: 'EC-305', name: 'Network Analysis', credits: 4, u1: 'Mesh, Nodal Analysis & Graph Theory (Trees, Cut-Sets)', u2: 'Network Theorems (Thevenin, Norton, Superposition, Reciprocity)', u3: 'Transient Response of RL, RC & RLC Circuits via Laplace', u4: 'Two-Port Network Parameters (Z, Y, h, ABCD)', u5: 'Network Functions, Poles-Zeros & Passive Filter Synthesis' },
        ],
        '4th Sem': [
          { code: 'ES-401', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Energy Resources, Sustainability & Conservation', u2: 'Ecosystems, Biodiversity & Ecological Balance', u3: 'Environmental Pollution & Waste Management', u4: 'Global Climate Issues & Environmental Impact Assessment', u5: 'Environmental Laws & Green Electronics' },
          { code: 'EC-402', name: 'Signals & Systems', credits: 4, u1: 'Continuous & Discrete-Time Signals and System Properties', u2: 'LTI Systems, Impulse Response & Convolution Integral/Sum', u3: 'Continuous-Time Fourier Series & Fourier Transform', u4: 'Laplace Transform, ROC & System Stability', u5: 'Z-Transform, Properties & Discrete LTI Analysis' },
          { code: 'EC-403', name: 'Analog Circuits', credits: 4, u1: 'Small-Signal BJT & MOSFET Amplifier Models', u2: 'Multistage & Frequency Response of Amplifiers', u3: 'Feedback Topologies & Oscillators (RC, LC, Crystal)', u4: 'Operational Amplifier (Op-Amp) Linear & Non-Linear Apps', u5: 'Power Amplifiers (Class A, B, AB, C) & Voltage Regulators' },
          { code: 'EC-404', name: 'Control Systems', credits: 4, u1: 'Open/Closed Loop Systems, Transfer Function & Block Reduction', u2: 'Signal Flow Graphs & Mason’s Gain Formula', u3: 'Time-Domain Analysis, Step Response & Steady-State Error', u4: 'Routh-Hurwitz Stability Criterion & Root Locus Technique', u5: 'Frequency Response: Bode Plot, Nyquist Criterion & State Space' },
          { code: 'EC-405', name: 'Analog Communication', credits: 4, u1: 'Random Processes, Noise & Spectral Density', u2: 'Amplitude Modulation (DSB-FC, DSB-SC, SSB, VSB)', u3: 'Angle Modulation (FM & PM), Bandwidth & Carson’s Rule', u4: 'AM/FM Transmitters & Superheterodyne Receivers', u5: 'Noise Performance in AM & FM Systems' },
        ],
        '5th Sem': [
          { code: 'EC-501', name: 'Microprocessor & its Applications', credits: 4, u1: '8085 Architecture, Pin Diagram & Addressing Modes', u2: '8085 Instruction Set, Assembly Language & Timing Diagrams', u3: '8086 16-Bit Microprocessor Architecture & Segmentation', u4: '8086 Instruction Set, Assembler Directives & Interrupts', u5: 'Peripheral Interfacing (8255 PPI, 8253 Timer, 8259 PIC, DMA)' },
          { code: 'EC-502', name: 'Digital Communication', credits: 4, u1: 'Sampling, Quantization, PCM, DPCM & Delta Modulation', u2: 'Baseband Transmission, Line Coding & Intersymbol Interference', u3: 'Digital Passband Modulation (ASK, FSK, PSK, QPSK, QAM)', u4: 'Optimum Receiver, Matched Filter & Probability of Error', u5: 'Information Theory, Shannon’s Theorem & Error Control Coding' },
          { code: 'EC-503', name: 'Mobile Communication', credits: 3, u1: 'Cellular Concept, Frequency Reuse & Co-Channel Interference', u2: 'Mobile Radio Propagation, Fading & Multipath Models', u3: 'Equalization, Diversity & Rake Receiver Techniques', u4: 'Multiple Access Techniques (FDMA, TDMA, CDMA, OFDMA)', u5: 'GSM, LTE (4G) & 5G NR Architecture Overview' },
          { code: 'EC-504', name: 'Electromagnetic Theory', credits: 3, u1: 'Vector Calculus, Coordinate Systems & Electrostatics', u2: 'Magnetostatics, Biot-Savart & Ampere’s Circuital Law', u3: 'Maxwell’s Equations & Boundary Conditions', u4: 'Uniform Plane Wave Propagation in Dielectrics & Conductors', u5: 'Transmission Lines, Smith Chart & Rectangular Waveguides' },
        ],
        '6th Sem': [
          { code: 'EC-601', name: 'Digital Signal Processing', credits: 4, u1: 'Discrete-Time Signals, Systems & Convolution', u2: 'Discrete Fourier Transform (DFT) & FFT Algorithms (DIT/DIF)', u3: 'IIR Digital Filter Design (Butterworth & Chebyshev)', u4: 'FIR Digital Filter Design Using Windowing Techniques', u5: 'DSP Architecture, Finite Word Length Effects & Applications' },
          { code: 'EC-602', name: 'Antennas & Wave Propagation', credits: 4, u1: 'Antenna Parameters: Radiation Pattern, Gain, Directivity', u2: 'Hertzian Dipole, Half-Wave Dipole & Monopole Antennas', u3: 'Antenna Arrays (Broadside, End-Fire & Binomial)', u4: 'Aperture, Horn, Parabolic Reflector & Microstrip Antennas', u5: 'Ground Wave, Sky Wave (Ionospheric) & Space Wave Propagation' },
          { code: 'EC-603', name: 'CMOS Design / Satellite Communication', credits: 3, u1: 'MOS Transistor Theory, Stick Diagrams & Layout Rules', u2: 'CMOS Inverter DC/Transient Characteristics & Power', u3: 'Combinational & Sequential CMOS Logic Design', u4: 'Orbital Mechanics, Kepler’s Laws & Link Budget Analysis', u5: 'Satellite Transponders, Earth Stations & GPS' },
          { code: 'EC-604', name: 'Microcontroller & Embedded Systems', credits: 3, u1: '8051 Microcontroller Architecture, Memory & Ports', u2: '8051 Assembly/C Programming, Timers & Serial Comm.', u3: 'ARM Cortex-M Architecture & Pipeline Overview', u4: 'Real-Time Operating Systems (RTOS) & Task Scheduling', u5: 'Embedded Interfacing (I2C, SPI, UART, ADC/PWM)' },
        ],
        '7th Sem': [
          { code: 'EC-701', name: 'VLSI Design', credits: 4, u1: 'VLSI Design Flow, Y-Chart & Fabrication Processes', u2: 'MOSFET Scaling, Short-Channel Effects & Parasitics', u3: 'Static & Dynamic CMOS Logic Styles (Domino, Pass-Transistor)', u4: 'Semiconductor Memories (SRAM, DRAM, Flash) & Clocking', u5: 'VLSI Testing, Fault Modeling & Design for Testability (DFT)' },
          { code: 'EC-702', name: 'Microwave Engineering', credits: 3, u1: 'Microwave Frequencies, Waveguides (TE/TM Modes)', u2: 'Microwave Passive Components (Tee Junctions, Circulators)', u3: 'Scattering Matrix (S-Parameters) Analysis', u4: 'Microwave Tubes (Klystron, Magnetron, TWT)', u5: 'Solid-State Microwave Devices (Gunn, IMPATT, PIN Diode)' },
          { code: 'EC-703', name: 'Cellular Mobile Communication / IoT', credits: 3, u1: 'Advanced Cellular Planning & Trunking Theory', u2: 'Spread Spectrum & WCDMA Air Interface', u3: 'OFDM, MIMO & Massive MIMO Systems', u4: 'Wireless Sensor Networks & IoT Protocols', u5: '5G Core Network & Millimeter-Wave Communication' },
        ],
        '8th Sem': [
          { code: 'EC-801', name: 'Optical Fiber Communication', credits: 4, u1: 'Optical Fiber Waveguide Theory, Step & Graded Index', u2: 'Signal Degradation: Attenuation & Dispersion Mechanisms', u3: 'Optical Sources (LED & Laser Diodes) and Coupling', u4: 'Optical Detectors (PIN & APD) and Receiver Sensitivity', u5: 'WDM Systems, EDFA Amplifiers & Optical Networks' },
          { code: 'EC-802', name: '5G Technology / Wireless Communication', credits: 3, u1: '5G Vision, Use Cases (eMBB, URLLC, mMTC) & Spectrum', u2: '5G New Radio (NR) Numerology & Frame Structure', u3: 'Beamforming, Massive MIMO & Channel Modeling', u4: 'Network Slicing, SDN & NFV in 5G Core', u5: '6G Research Trends & Terahertz Communication' },
          { code: 'EC-803', name: 'Digital Image Processing', credits: 3, u1: 'Image Fundamentals, Sampling & Color Models', u2: 'Spatial Enhancement & Histogram Equalization', u3: '2D Fourier Transform & Frequency Domain Filtering', u4: 'Image Restoration & Noise Models', u5: 'Image Compression Standards & Feature Extraction' },
        ],
      },
      ME: {
        '3rd Sem': [
          { code: 'BT-301', name: 'Mathematics - III', credits: 4, u1: 'Numerical Methods for Roots & Interpolation', u2: 'Numerical Integration & Linear Algebraic Systems', u3: 'Numerical Solution of Differential Equations', u4: 'Laplace Transforms & Inverse Transforms', u5: 'Partial Differential Equations & Probability' },
          { code: 'ME-302', name: 'Thermodynamics', credits: 4, u1: 'Basic Concepts, Zeroth & First Law for Closed/Open Systems', u2: 'Second Law, Carnot Cycle, Clausius Inequality & Entropy', u3: 'Availability, Irreversibility & Pure Substance (Steam)', u4: 'Gas Power Cycles (Otto, Diesel, Dual, Brayton)', u5: 'Vapour Power Cycles (Rankine, Reheat & Regenerative)' },
          { code: 'ME-303', name: 'Materials Technology', credits: 4, u1: 'Crystal Structures, Imperfections & Solidification', u2: 'Phase Diagrams & Iron-Iron Carbide Equilibrium Diagram', u3: 'TTT Curves & Heat Treatment (Annealing, Tempering, Hardening)', u4: 'Ferrous, Non-Ferrous Alloys & Composite Materials', u5: 'Destructive & Non-Destructive Testing (NDT) of Materials' },
          { code: 'ME-304', name: 'Strength of Materials', credits: 4, u1: 'Simple Stress-Strain, Elastic Constants & Thermal Stresses', u2: 'Shear Force & Bending Moment Diagrams (SFD & BMD)', u3: 'Bending & Shear Stresses in Beams and Deflection', u4: 'Torsion of Circular Shafts & Thin Pressure Vessels', u5: 'Principal Stresses, Mohr’s Circle & Euler’s Column Theory' },
          { code: 'ME-305', name: 'Manufacturing Process', credits: 4, u1: 'Pattern Making, Moulding Sands & Casting Processes', u2: 'Welding Processes (Arc, Gas, TIG, MIG, Resistance)', u3: 'Metal Forming: Forging, Rolling, Extrusion & Drawing', u4: 'Sheet Metal Operations & Powder Metallurgy', u5: 'Lathe, Drilling, Milling & Grinding Machine Operations' },
        ],
        '4th Sem': [
          { code: 'ES-401', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Conventional & Non-Conventional Energy Resources', u2: 'Ecosystems, Biodiversity & Conservation', u3: 'Industrial Pollution & Control Technologies', u4: 'Global Environmental Issues & Carbon Footprint', u5: 'Environmental Laws & Sustainable Manufacturing' },
          { code: 'ME-402', name: 'Instrumentation & Control', credits: 4, u1: 'Measurement Systems, Static/Dynamic Characteristics & Error', u2: 'Pressure, Temperature, Flow & Force Transducers', u3: 'Metrology: Limits, Fits, Tolerances & Surface Roughness', u4: 'Control System Modeling & Transfer Functions', u5: 'Stability Analysis, Routh Criterion & PID Controllers' },
          { code: 'ME-403', name: 'Theory of Machines', credits: 4, u1: 'Kinematic Links, Pairs, Inversions & Degree of Freedom', u2: 'Velocity & Acceleration Analysis of Planar Mechanisms', u3: 'Cam Profile Design & Follower Motions', u4: 'Gears, Gear Trains (Simple, Compound, Epicyclic)', u5: 'Flywheels, Governors, Gyroscope & Balancing of Masses' },
          { code: 'ME-404', name: 'Fluid Mechanics', credits: 4, u1: 'Fluid Properties, Pascal’s Law & Hydrostatic Forces', u2: 'Buoyancy, Metacentric Height & Fluid Kinematics', u3: 'Fluid Dynamics: Euler’s & Bernoulli’s Equations', u4: 'Laminar/Turbulent Pipe Flow & Darcy-Weisbach Equation', u5: 'Boundary Layer Theory, Drag, Lift & Dimensional Analysis' },
          { code: 'ME-405', name: 'Manufacturing Technology', credits: 4, u1: 'Mechanics of Metal Cutting & Merchant’s Circle Diagram', u2: 'Tool Wear, Tool Life (Taylor’s Eq.) & Cutting Fluids', u3: 'Gear Manufacturing & Broaching Operations', u4: 'Unconventional Machining (EDM, ECM, USM, LBM)', u5: 'Jigs, Fixtures & CNC Part Programming Basics' },
        ],
        '5th Sem': [
          { code: 'ME-501', name: 'Internal Combustion Engines', credits: 4, u1: 'Air-Standard vs Fuel-Air & Actual Cycles', u2: 'Carburetion, MPFI & Diesel Fuel Injection Systems', u3: 'Combustion in SI & CI Engines and Knocking/Detonation', u4: 'Engine Cooling, Lubrication, Supercharging & Turbocharging', u5: 'Engine Testing, Heat Balance Sheet & Emission Control' },
          { code: 'ME-502', name: 'Mechanical Vibration', credits: 4, u1: 'Undamped & Damped Free Vibrations of Single-DOF Systems', u2: 'Forced Vibrations, Magnification Factor & Vibration Isolation', u3: 'Two-Degree-of-Freedom Systems & Vibration Absorbers', u4: 'Multi-DOF Systems, Rayleigh’s & Dunkerley’s Methods', u5: 'Whirling of Shafts, Critical Speed & Torsional Vibrations' },
          { code: 'ME-503', name: 'Dynamics of Machine / Mechatronics', credits: 3, u1: 'Static & Dynamic Force Analysis of Mechanisms', u2: 'Turning Moment Diagrams & Flywheel Design', u3: 'Balancing of Rotating & Reciprocating Masses', u4: 'Mechatronics Sensors, Actuators & PLC Programming', u5: 'Pneumatic & Hydraulic Control Circuits' },
          { code: 'ME-504', name: 'Industrial Engineering & Ergonomics', credits: 3, u1: 'Productivity, Work Study & Method Study Charts', u2: 'Time Study, Standard Time & Ergonomic Workplace Design', u3: 'Plant Location, Facility Layout & Material Handling', u4: 'Production Planning, Forecasting & Inventory Control (EOQ)', u5: 'Statistical Quality Control (SQC) & Control Charts' },
        ],
        '6th Sem': [
          { code: 'ME-601', name: 'Thermal Engineering & Gas Dynamics', credits: 4, u1: 'Steam Nozzles, Critical Pressure Ratio & Supersaturated Flow', u2: 'Impulse & Reaction Steam Turbines and Velocity Diagrams', u3: 'Steam Condensers & Cooling Towers', u4: 'Reciprocating & Rotary Air Compressors', u5: 'Gas Turbines, Jet Propulsion & Compressible Flow Basics' },
          { code: 'ME-602', name: 'Machine Component Design', credits: 4, u1: 'Design Considerations, Factor of Safety & Theories of Failure', u2: 'Design of Shafts, Keys & Couplings', u3: 'Design of Riveted, Bolted & Welded Joints', u4: 'Design of Helical & Leaf Springs', u5: 'Design of Spur/Helical Gears & Rolling Contact Bearings' },
          { code: 'ME-603', name: 'Turbo Machinery', credits: 3, u1: 'Euler’s Turbo-Machine Equation & Velocity Triangles', u2: 'Hydraulic Turbines (Pelton, Francis, Kaplan)', u3: 'Centrifugal Pumps, Cavitation & NPSH', u4: 'Centrifugal & Axial Flow Compressors', u5: 'Dimensional Analysis & Performance Characteristics' },
          { code: 'ME-604', name: 'Robotics / Optimization Techniques', credits: 3, u1: 'Robot Anatomy, Configurations & End Effectors', u2: 'Forward & Inverse Kinematics (D-H Convention)', u3: 'Trajectory Planning, Sensors & Robot Vision', u4: 'Linear Programming & Non-Linear Optimization', u5: 'Industrial Robotics Applications & Safety' },
        ],
        '7th Sem': [
          { code: 'ME-701', name: 'Heat & Mass Transfer', credits: 4, u1: '1D Steady-State Conduction, Composite Walls & Fins', u2: 'Transient Heat Conduction & Lumped Capacitance', u3: 'Free & Forced Convection and Dimensionless Numbers', u4: 'Thermal Radiation, Stefan-Boltzmann & View Factors', u5: 'Heat Exchangers (LMTD, NTU) & Mass Transfer Basics' },
          { code: 'ME-702', name: 'Power Plant Engineering', credits: 3, u1: 'Thermal Power Plant Layout, Boilers & Draught', u2: 'Hydroelectric Power Plants & Hydrology', u3: 'Nuclear Power Plants, Reactors & Waste Disposal', u4: 'Diesel, Gas Turbine & Combined Cycle Power Plants', u5: 'Power Plant Economics, Load Curves & Tariff' },
          { code: 'ME-703', name: 'Operations Research & Supply Chain', credits: 3, u1: 'Simplex Algorithm, Big-M & Two-Phase Methods', u2: 'Transportation, Transshipment & Assignment Models', u3: 'Project Management (PERT/CPM) & Sequencing', u4: 'Game Theory, Queuing Models & Simulation', u5: 'Supply Chain Management & Logistics Optimization' },
        ],
        '8th Sem': [
          { code: 'ME-801', name: 'Refrigeration & Air Conditioning', credits: 4, u1: 'Air Refrigeration (Bell-Coleman) & Aircraft Cooling', u2: 'Vapour Compression Refrigeration System (VCRS) & Subcooling', u3: 'Vapour Absorption Refrigeration System (VARS) & Refrigerants', u4: 'Psychrometry, Psychrometric Processes & Comfort Chart', u5: 'Cooling Load Calculations & Air Conditioning Systems' },
          { code: 'ME-802', name: 'Automobile Engineering', credits: 3, u1: 'Chassis Layout, Clutches & Gearboxes (Synchromesh)', u2: 'Propeller Shaft, Differential & Rear Axle Drives', u3: 'Steering Geometry, Wheel Alignment & Power Steering', u4: 'Suspension Systems & Hydraulic/ABS Braking Systems', u5: 'Automotive Electricals, Hybrid & Electric Vehicles' },
          { code: 'ME-803', name: 'Energy Conservation, Management & Audit', credits: 3, u1: 'Energy Scenario, Energy Audit Methodology & Instruments', u2: 'Thermal Energy Conservation in Boilers & Furnaces', u3: 'Electrical Energy Conservation in Motors & Lighting', u4: 'Cogeneration & Waste Heat Recovery Systems', u5: 'Financial Analysis of Energy Projects (NPV, IRR, Payback)' },
        ],
      },
      CE: {
        '3rd Sem': [
          { code: 'BT-301', name: 'Mathematics - III', credits: 4, u1: 'Numerical Methods for Equations & Interpolation', u2: 'Numerical Integration & Matrix Inversion', u3: 'Numerical Solution of ODEs & PDEs', u4: 'Laplace & Inverse Laplace Transforms', u5: 'Probability Distributions & Curve Fitting' },
          { code: 'CE-302', name: 'Construction Materials', credits: 4, u1: 'Stones, Bricks, Tiles & Clay Products', u2: 'Lime, Cement Composition, Hydration & Laboratory Tests', u3: 'Mortar, Concrete Mix Design, Workability & Curing', u4: 'Timber, Seasoning, Preservation & Steel Sections', u5: 'Paints, Varnishes, Glass, Plastics & Bituminous Materials' },
          { code: 'CE-303', name: 'Surveying', credits: 4, u1: 'Chain & Compass Surveying, Bearings & Local Attraction', u2: 'Plane Table Surveying & Theodolite Traversing', u3: 'Levelling, Contouring & Area/Volume Computations', u4: 'Tacheometric Surveying & Trigonometric Levelling', u5: 'Simple Circular Curves, Transition Curves & Total Station' },
          { code: 'CE-304', name: 'Building Planning & Architecture', credits: 4, u1: 'Building Bye-Laws, Orientation, Ventilation & Acoustics', u2: 'Planning of Residential & Public Buildings', u3: 'Building Services: Lifts, Fire Safety & Plumbing', u4: 'Principles of Architectural Composition & Aesthetics', u5: 'Perspective Drawing & Urban Town Planning Concepts' },
          { code: 'CE-305', name: 'Strength of Materials', credits: 4, u1: 'Complex Stress-Strain & Mohr’s Circle of Stress', u2: 'Bending & Shear Stress Distribution in Beams', u3: 'Slope & Deflection of Beams (Double Integration, Macaulay)', u4: 'Columns & Struts (Euler’s & Rankine’s Formulae)', u5: 'Thin/Thick Cylinders & Combined Bending and Torsion' },
        ],
        '4th Sem': [
          { code: 'ES-401', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Energy Resources & Sustainable Infrastructure', u2: 'Ecosystems, Biodiversity & Conservation', u3: 'Water, Air & Soil Pollution Control', u4: 'Solid Waste Management & EIA', u5: 'Climate Change & Environmental Legislation' },
          { code: 'CE-402', name: 'Construction Technology', credits: 4, u1: 'Shallow & Deep Foundations (Pile, Pier, Caisson)', u2: 'Stone & Brick Masonry Construction and Bonds', u3: 'Formwork, Scaffolding, Shoring & Underpinning', u4: 'Floors, Roofs, Doors, Windows & Stairs', u5: 'Damp Proofing, Plastering & Construction Equipment' },
          { code: 'CE-403', name: 'Structural Analysis - I', credits: 4, u1: 'Static & Kinematic Indeterminacy of Structures', u2: 'Analysis of Fixed & Continuous Beams (Three-Moment Eq.)', u3: 'Slope Deflection & Moment Distribution Methods', u4: 'Analysis of Plane Trusses & Three-Hinged Arches', u5: 'Influence Line Diagrams (ILD) for Beams & Trusses' },
          { code: 'CE-404', name: 'Transportation Engineering - I', credits: 4, u1: 'Railway Track Components, Gauges, Rails & Sleepers', u2: 'Geometric Design of Railway Track, Points & Crossings', u3: 'Bridge Site Selection, Foundations & Loading Standards', u4: 'Types of Bridges, Erection & Maintenance', u5: 'Tunnel Alignment, Shafts & Tunneling Methods' },
          { code: 'CE-405', name: 'Engineering Geology & Remote Sensing', credits: 4, u1: 'Mineralogy, Physical Properties & Rock-Forming Minerals', u2: 'Petrology: Igneous, Sedimentary & Metamorphic Rocks', u3: 'Structural Geology: Folds, Faults, Joints & Unconformities', u4: 'Geological Investigations for Dams, Tunnels & Landslides', u5: 'Principles of Remote Sensing, Aerial Photo & GIS' },
        ],
        '5th Sem': [
          { code: 'CE-501', name: 'Fluid Mechanics - I', credits: 4, u1: 'Fluid Properties, Manometry & Hydrostatic Pressure', u2: 'Buoyancy, Stability of Floating Bodies & Kinematics', u3: 'Bernoulli’s Theorem & Flow Measurement (Orifice, Venturi)', u4: 'Laminar & Turbulent Flow Through Pipes', u5: 'Open Channel Flow, Chezy/Manning Formulas & Hydraulic Jump' },
          { code: 'CE-502', name: 'Transportation Engineering - II', credits: 4, u1: 'Highway Planning, Alignment & Geometric Design', u2: 'Sight Distance, Horizontal/Vertical Curves & Superelevation', u3: 'Traffic Engineering, Surveys, Signals & Intersections', u4: 'Highway Materials (Bitumen, Aggregates) & Marshall Mix', u5: 'Flexible & Rigid Pavement Design (IRC Guidelines)' },
          { code: 'CE-503', name: 'Structural Analysis - II', credits: 3, u1: 'Strain Energy & Castigliano’s Theorems', u2: 'Two-Hinged & Fixed Arches Analysis', u3: 'Suspension Bridges & Stiffening Girders', u4: 'Matrix Flexibility & Stiffness Methods', u5: 'Plastic Analysis of Steel Beams & Frames' },
          { code: 'CE-504', name: 'Quantity Surveying & Costing', credits: 3, u1: 'Types of Estimates & Units of Measurement', u2: 'Detailed Estimate of Buildings (Long-Wall/Short-Wall)', u3: 'Earthwork Estimation in Roads & Canals', u4: 'Analysis of Rates & Specifications of Works', u5: 'Contracts, Tenders, Valuation & Arbitration' },
        ],
        '6th Sem': [
          { code: 'CE-601', name: 'Structural Design & Drawing (RCC-I)', credits: 4, u1: 'Working Stress vs Limit State Method (IS 456:2000)', u2: 'Design of Singly & Doubly Reinforced Beams', u3: 'Design for Shear, Bond, Development Length & Torsion', u4: 'Design of One-Way & Two-Way Slabs and Staircases', u5: 'Design of Axially & Eccentrically Loaded Columns & Footings' },
          { code: 'CE-602', name: 'Environmental Engineering - I', credits: 4, u1: 'Water Demand Forecasting, Quality Standards & Intake', u2: 'Sedimentation, Coagulation & Flocculation', u3: 'Rapid & Slow Sand Filtration and Disinfection', u4: 'Water Softening & Distribution Network Analysis', u5: 'Sewerage Systems, Sewer Design & Wastewater Characteristics' },
          { code: 'CE-603', name: 'Water Resources Engineering', credits: 3, u1: 'Irrigation Methods, Soil-Water-Plant Relationships', u2: 'Canal Design: Kennedy’s & Lacey’s Silt Theories', u3: 'Diversion Headworks, Weirs & Bligh’s/Khosla’s Theory', u4: 'Gravity Dams, Spillways & Energy Dissipation', u5: 'Cross-Drainage Works & River Training' },
          { code: 'CE-604', name: 'Fluid Mechanics - II', credits: 3, u1: 'Boundary Layer Separation & Control', u2: 'Forces on Submerged Bodies (Drag & Lift)', u3: 'Gradually Varied Flow (GVF) Profiles & Computation', u4: 'Rapidly Varied Flow & Surge Waves', u5: 'Hydraulic Similitude & Model Testing' },
        ],
        '7th Sem': [
          { code: 'CE-701', name: 'Geotechnical Engineering', credits: 4, u1: 'Index Properties of Soil, Phase Relations & Classification', u2: 'Permeability, Seepage & Flow Nets', u3: 'Compaction (Proctor Test) & Terzaghi’s Consolidation', u4: 'Shear Strength of Soil & Mohr-Coulomb Failure Theory', u5: 'Earth Pressure Theories (Rankine & Coulomb) & Slope Stability' },
          { code: 'CE-702', name: 'Structural Design & Drawing (RCC-II)', credits: 3, u1: 'Design of Retaining Walls (Cantilever & Counterfort)', u2: 'Design of Overhead & Underground Water Tanks (IS 3370)', u3: 'Design of Flat Slabs & Grid Floors', u4: 'Design of Combined & Raft Foundations', u5: 'Prestressed Concrete Principles & Losses' },
          { code: 'CE-703', name: 'Integrated Waste Management / IoT', credits: 3, u1: 'Municipal Solid Waste Generation & Collection', u2: 'Composting, Incineration & Sanitary Landfilling', u3: 'Hazardous, Biomedical & E-Waste Management', u4: 'Wastewater Treatment (Activated Sludge, Trickling Filter)', u5: 'Smart Civil Infrastructure & Sensor Monitoring' },
        ],
        '8th Sem': [
          { code: 'CE-801', name: 'Design of Steel Structures', credits: 4, u1: 'Limit State Design of Steel (IS 800) & Bolted/Welded Joints', u2: 'Design of Tension & Compression Members (Struts, Built-Up)', u3: 'Design of Steel Beams & Plate Girders', u4: 'Design of Column Bases (Slab & Gusseted Base)', u5: 'Design of Industrial Roof Trusses & Gantry Girders' },
          { code: 'CE-802', name: 'Foundation Engineering / Engineering Hydrology', credits: 3, u1: 'Subsurface Exploration & Bearing Capacity (Terzaghi, Meyerhof)', u2: 'Pile Foundations, Group Efficiency & Settlement', u3: 'Hydrologic Cycle, Precipitation & Runoff Hydrographs', u4: 'Flood Routing & Groundwater Hydrology', u5: 'Soil Stabilization & Ground Improvement' },
          { code: 'CE-803', name: 'Earthquake Resistant Design / Retrofitting', credits: 3, u1: 'Seismology, Seismic Waves & Response Spectrum', u2: 'Seismic Analysis of Buildings (IS 1893)', u3: 'Ductile Detailing of RC Structures (IS 13920)', u4: 'Non-Destructive Evaluation of Distressed Structures', u5: 'Retrofitting & Rehabilitation Techniques' },
        ],
      },
      EE: {
        '3rd Sem': [
          { code: 'ES-301', name: 'Energy & Environmental Engineering', credits: 3, u1: 'Energy Resources, Sustainability & Storage', u2: 'Ecosystems, Food Webs & Biodiversity', u3: 'Pollution Control & Solid Waste Management', u4: 'Global Climate Issues & Environmental Ethics', u5: 'Environmental Laws & Green Power' },
          { code: 'EX-302', name: 'Signals & Systems', credits: 4, u1: 'Signal Classifications & System Linearity/Causality', u2: 'Convolution & LTI System Differential Equations', u3: 'Fourier Series & Fourier Transform Properties', u4: 'Laplace Transform & Transfer Function Analysis', u5: 'Sampling Theorem & Z-Transform Fundamentals' },
          { code: 'EX-303', name: 'Electrical Measurement & Measuring Instruments', credits: 4, u1: 'Measurement Errors & Analog Instruments (PMMC, MI)', u2: 'Electrodynamometer Wattmeter & Induction Energy Meter', u3: 'Instrument Transformers (CT & PT) & Testing', u4: 'DC/AC Bridges for Resistance, Inductance & Capacitance', u5: 'CRO, Digital Multimeters & Electronic Instrumentation' },
          { code: 'EX-304', name: 'Network Analysis', credits: 4, u1: 'Circuit Theorems, Source Transformation & Graph Theory', u2: 'Transient Analysis of RL, RC & RLC Networks', u3: 'Resonance, Coupled Circuits & Magnetically Coupled Coils', u4: 'Two-Port Networks & Interconnections', u5: 'Network Synthesis (Foster & Cauer Forms)' },
          { code: 'EX-305', name: 'Analog Electronics', credits: 4, u1: 'Diode Clippers, Clampers, Zener Regulators & Rectifiers', u2: 'BJT Biasing, Stability Factors & Hybrid-Pi Model', u3: 'MOSFET Amplifiers & Frequency Response', u4: 'Feedback Amplifiers & Sinusoidal Oscillators', u5: 'Op-Amp Applications, Active Filters & IC-555 Timer' },
        ],
        '4th Sem': [
          { code: 'BT-401', name: 'Mathematics - III', credits: 4, u1: 'Numerical Methods for Equations & Interpolation', u2: 'Numerical Integration & Linear Systems', u3: 'Runge-Kutta Methods for Differential Equations', u4: 'Laplace & Inverse Laplace Transforms', u5: 'Probability Distributions & Statistics' },
          { code: 'EX-402', name: 'Electrical Machine - I', credits: 4, u1: 'Electromechanical Energy Conversion Principles', u2: 'DC Generators: Construction, EMF Eq. & Characteristics', u3: 'DC Motors: Torque, Speed Control, Starting & Braking', u4: 'Single-Phase Transformers: Equivalent Circuit, OC/SC Tests', u5: 'Three-Phase Transformers, Connections & Autotransformers' },
          { code: 'EX-403', name: 'Digital Electronics & Logic Design', credits: 4, u1: 'Number Systems, Codes & K-Map Simplification', u2: 'Combinational Logic Design (Adders, Mux, Comparators)', u3: 'Sequential Circuits, Flip-Flops, Counters & Registers', u4: 'Logic Families (TTL, CMOS) & Interfacing', u5: 'ADC/DAC Converters & Programmable Logic Devices' },
          { code: 'EX-404', name: 'Power System - I', credits: 4, u1: 'Thermal, Hydro & Nuclear Power Generation Structure', u2: 'Transmission Line Parameters (R, L, C) & Skin/Proximity Effect', u3: 'Performance of Short, Medium & Long Transmission Lines', u4: 'Overhead Line Insulators, String Efficiency & Corona', u5: 'Underground Cables, Grading & Distribution Systems' },
          { code: 'EX-405', name: 'Control System', credits: 4, u1: 'Mathematical Modeling, Block Diagrams & Signal Flow Graphs', u2: 'Time-Domain Response & Steady-State Error Coefficients', u3: 'Routh-Hurwitz Criterion & Root Locus Design', u4: 'Frequency Domain Analysis (Bode, Polar & Nyquist Plots)', u5: 'Compensators (Lead, Lag) & State-Space Representation' },
        ],
        '5th Sem': [
          { code: 'EX-501', name: 'Electrical Machine - II', credits: 4, u1: 'Three-Phase Induction Motor: Torque-Slip & Circle Diagram', u2: 'Starting, Speed Control & Braking of Induction Motors', u3: 'Single-Phase Induction Motors & Double Revolving Field Theory', u4: 'Synchronous Generators: Armature Reaction & Voltage Regulation', u5: 'Synchronous Motors, V-Curves, Hunting & Parallel Operation' },
          { code: 'EX-502', name: 'Power Electronics', credits: 4, u1: 'Power Semiconductor Devices (SCR, MOSFET, IGBT, Triac)', u2: 'Single-Phase & Three-Phase Controlled Rectifiers', u3: 'DC-DC Choppers (Buck, Boost, Buck-Boost)', u4: 'Single-Phase & Three-Phase Inverters and PWM Control', u5: 'AC Voltage Controllers & Cycloconverters' },
          { code: 'EX-503', name: 'Electrical Power Generation & Economy', credits: 3, u1: 'Load Curves, Diversity Factor & Plant Capacity', u2: 'Economic Load Dispatch & Incremental Fuel Cost', u3: 'Tariff Structures & Power Factor Improvement', u4: 'Solar PV & Wind Energy Conversion Systems', u5: 'Energy Storage & Microgrid Integration' },
          { code: 'EX-504', name: 'Electromagnetic Theory / Industrial Electronics', credits: 3, u1: 'Electrostatics, Gauss’s Law & Boundary Value Problems', u2: 'Magnetostatics, Inductance & Magnetic Forces', u3: 'Maxwell’s Equations & Poynting Vector', u4: 'Electromagnetic Wave Propagation & Shielding', u5: 'Industrial Heating, Welding & Ultrasonic Applications' },
        ],
        '6th Sem': [
          { code: 'EX-601', name: 'Power System - II', credits: 4, u1: 'Per-Unit System & Bus Admittance Matrix (Y-Bus)', u2: 'Load Flow Studies (Gauss-Seidel & Newton-Raphson)', u3: 'Symmetrical & Unsymmetrical Fault Analysis (LG, LL, LLG)', u4: 'Symmetrical Components & Sequence Networks', u5: 'Power System Stability & Equal Area Criterion' },
          { code: 'EX-602', name: 'Microprocessor & Microcontroller', credits: 4, u1: '8085/8086 Microprocessor Architecture & Programming', u2: 'Memory & Peripheral Interfacing (8255, 8254, 8259)', u3: '8051 Microcontroller Hardware, Timers & Interrupts', u4: '8051 Embedded C Programming & Serial Port', u5: 'Microcontroller Applications in Motor & Power Control' },
          { code: 'EX-603', name: 'Utilization of Electrical Engineering', credits: 3, u1: 'Electric Drives, Load Equalization & Motor Selection', u2: 'Electric Heating (Resistance, Induction, Dielectric) & Welding', u3: 'Illumination Laws, Lamps & Street/Flood Lighting Design', u4: 'Electric Traction Systems, Speed-Time Curves & Braking', u5: 'Electrolytic Processes & Battery Charging' },
          { code: 'EX-604', name: 'Energy Conservation & Management', credits: 3, u1: 'Energy Audit Principles & DSM Strategies', u2: 'Energy Efficiency in Transformers & Induction Motors', u3: 'Reactive Power Compensation & Harmonics Mitigation', u4: 'HVAC, Pumping & Compressed Air Optimization', u5: 'Energy Conservation Building Code (ECBC)' },
        ],
        '7th Sem': [
          { code: 'EX-701', name: 'Switchgear & Protection', credits: 4, u1: 'Protective Relaying Principles, Zones & CT/PT Burden', u2: 'Overcurrent, Directional & Distance (Impedance) Relays', u3: 'Differential Protection of Transformers, Generators & Busbars', u4: 'Circuit Breakers: Arc Interruption, SF6, Vacuum & Air Blast', u5: 'Numerical Relays & Surge Protection (Lightning Arresters)' },
          { code: 'EX-702', name: 'Electrical Drives', credits: 3, u1: 'Dynamics of Electric Drives & Four-Quadrant Operation', u2: 'Controlled Rectifier & Chopper-Fed DC Motor Drives', u3: 'V/f Control & Vector Control of Induction Motor Drives', u4: 'Synchronous Motor & Brushless DC (BLDC) Drives', u5: 'Closed-Loop Drive Control & Industrial Applications' },
          { code: 'EX-703', name: 'High Voltage Engineering / Smart Grid', credits: 3, u1: 'Breakdown Mechanisms in Gases, Liquids & Solids', u2: 'Generation of High DC, AC & Impulse Voltages', u3: 'Measurement of High Voltages & Non-Destructive Testing', u4: 'Smart Grid Architecture, AMI & PMU/WAMS', u5: 'Insulation Coordination in Power Systems' },
        ],
        '8th Sem': [
          { code: 'EX-801', name: 'Computer Aided Power System Analysis', credits: 4, u1: 'Network Topology, Incidence Matrices & Z-Bus Building', u2: 'Fast Decoupled Load Flow & Contingency Analysis', u3: 'Optimal Power Flow (OPF) & Unit Commitment', u4: 'Automatic Generation Control (AGC) & LFC', u5: 'Voltage Stability & FACTS Controllers (SVC, STATCOM)' },
          { code: 'EX-802', name: 'EHVAC & HVDC Transmission', credits: 3, u1: 'EHV AC Transmission, Bundled Conductors & Corona Loss', u2: 'Reactive Power Compensation in EHV Lines', u3: 'HVDC Transmission Links, Converters & Control', u4: 'Harmonics, Filters & Faults in HVDC Systems', u5: 'Multi-Terminal HVDC & VSC-HVDC Systems' },
          { code: 'EX-803', name: 'Power Quality & Renewable Integration', credits: 3, u1: 'Power Quality Issues: Sag, Swell, Transients & Flicker', u2: 'Harmonic Distortion (THD) & IEEE-519 Standards', u3: 'Passive & Active Power Filters (APF) and DVR/UPQC', u4: 'Grid Synchronization of Solar & Wind Plants', u5: 'Electric Vehicle Charging Infrastructure & V2G' },
        ],
      },
    };

    Object.entries(RGPV_FULL_SCHEME_CATALOG).forEach(([branchKey, semMap]) => {
      Object.entries(semMap).forEach(([semLabel, subjects]) => {
        subjects.forEach((s) => {
          if (!RGPV_SUBJECT_BANK[s.code]) {
            RGPV_SUBJECT_BANK[s.code] = {
              code: s.code,
              name: s.name,
              credits: s.credits,
              units: [
                {
                  unit: 'Unit 01',
                  title: s.u1,
                  weightage: 22,
                  topics: [
                    { name: `${s.u1} — Core Principles & Governing Equations`, priority: 'High', weightage: 12, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.1 (a) [7M]' },
                    { name: `${s.u1} — Analytical Derivations & Numericals`, priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.1 (b) [7M]' },
                  ],
                },
                {
                  unit: 'Unit 02',
                  title: s.u2,
                  weightage: 20,
                  topics: [
                    { name: `${s.u2} — Fundamental Theory & Architecture`, priority: 'High', weightage: 11, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.3 (a) [7M]' },
                    { name: `${s.u2} — Standard RGPV Problem Solving`, priority: 'Medium', weightage: 9, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.3 (b) [7M]' },
                  ],
                },
                {
                  unit: 'Unit 03',
                  title: s.u3,
                  weightage: 20,
                  topics: [
                    { name: `${s.u3} — Key Theorems, Models & Proofs`, priority: 'High', weightage: 11, askedCount: 5, janDecCount: 3, mayJuneCount: 2, section: 'Q.5 (a) [7M]' },
                    { name: `${s.u3} — Comparative Analysis & Applications`, priority: 'Medium', weightage: 9, askedCount: 3, janDecCount: 2, mayJuneCount: 1, section: 'Q.5 (b) [7M]' },
                  ],
                },
                {
                  unit: 'Unit 04',
                  title: s.u4,
                  weightage: 20,
                  topics: [
                    { name: `${s.u4} — Design Methodology & Algorithms`, priority: 'High', weightage: 11, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.7 (a) [7M]' },
                    { name: `${s.u4} — Performance Analysis & Case Studies`, priority: 'Medium', weightage: 9, askedCount: 3, janDecCount: 1, mayJuneCount: 2, section: 'Q.7 (b) [7M]' },
                  ],
                },
                {
                  unit: 'Unit 05',
                  title: s.u5,
                  weightage: 18,
                  topics: [
                    { name: `${s.u5} — Advanced Concepts & Practical Systems`, priority: 'High', weightage: 10, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (a) [7M]' },
                    { name: `${s.u5} — Important RGPV Short Notes & Numericals`, priority: 'High', weightage: 8, askedCount: 4, janDecCount: 2, mayJuneCount: 2, section: 'Q.8 (b) [7M]' },
                  ],
                },
              ],
              papers: [
                {
                  session: `RGPV Dec-2025 (${s.code})`,
                  questions: [
                    {
                      id: `${s.code.toLowerCase()}-d25-1`,
                      unit: 'Unit 01',
                      qNo: 'Q.1 (a)',
                      marks: 7,
                      section: 'Long Answer',
                      topic: `${s.u1} — Core Principles & Governing Equations`,
                      text: `Explain the fundamental concepts of ${s.u1} in ${s.name} with neat labeled diagrams and governing relations.`,
                    },
                    {
                      id: `${s.code.toLowerCase()}-d25-2`,
                      unit: 'Unit 03',
                      qNo: 'Q.5 (a)',
                      marks: 7,
                      section: 'Analytical',
                      topic: `${s.u3} — Key Theorems, Models & Proofs`,
                      text: `Discuss ${s.u3} in detail and explain its practical engineering applications in ${s.name}.`,
                    },
                  ],
                },
                {
                  session: `RGPV June-2025 (${s.code})`,
                  questions: [
                    {
                      id: `${s.code.toLowerCase()}-j25-1`,
                      unit: 'Unit 02',
                      qNo: 'Q.3 (a)',
                      marks: 7,
                      section: 'Theory + Derivation',
                      topic: `${s.u2} — Fundamental Theory & Architecture`,
                      text: `Describe ${s.u2} with a step-by-step analytical formulation and highlight key assumptions.`,
                    },
                    {
                      id: `${s.code.toLowerCase()}-j25-2`,
                      unit: 'Unit 04',
                      qNo: 'Q.7 (a)',
                      marks: 7,
                      section: 'Design / Proof',
                      topic: `${s.u4} — Design Methodology & Algorithms`,
                      text: `Explain ${s.u4} with a worked-out example as per RGPV university examination pattern.`,
                    },
                  ],
                },
              ],
            };
          }
        });
      });
    });

    function UniversityWallahLogo({ variant = 'header', darkText = false }) {
      const uid = variant;
      const primaryColor = darkText ? '#1C1917' : '#FFFFFF';
      const goldColor = '#FACC15';
      const goldDeep = '#EAB308';

      if (variant === 'emblem') {
        return (
          <svg viewBox="0 0 130 120" className={variant === 'loader-emblem' ? 'w-16 h-16 sm:w-20 sm:h-20 shrink-0 overflow-visible' : 'w-10 h-10 shrink-0 overflow-visible'} aria-label="UW Emblem">
            <defs>
              <filter id={`uwShadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.45" />
              </filter>
            </defs>
            <g filter={`url(#uwShadow-${uid})`}>
              <path
                d="M 14 68 C 12 36, 36 14, 68 15 L 88 24 L 68 33 L 52 26 C 32 30, 18 47, 14 68 Z"
                fill={primaryColor}
              />
              <path
                d="M 22 66 C 21 42, 41 24, 65 26 C 75 27, 83 31, 89 37 L 83 41 C 78 36, 71 33, 64 32 C 44 31, 28 46, 28 65 C 28 84, 44 99, 64 98 C 72 98, 80 94, 86 89 L 90 93 C 83 100, 73 104, 63 104 C 39 104, 21 88, 22 66 Z"
                fill={goldColor}
              />
              <path
                d="M 18 76 C 24 98, 46 112, 70 109 C 82 107, 92 101, 99 91 C 91 99, 81 103, 69 104 C 48 106, 28 94, 18 76 Z"
                fill={primaryColor}
              />
              <line x1="88" y1="24" x2="88" y2="39" stroke={goldDeep} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 85 39 L 91 39 L 93 51 L 83 51 Z" fill={goldColor} />
              <text
                x="30"
                y="76"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontSize="50"
                fill={primaryColor}
              >
                U
              </text>
              <path
                d="M 65 56 C 82 43, 108 44, 113 64 C 114 68, 113 72, 111 75 C 112 69, 111 63, 107 59 C 99 51, 80 51, 65 56 Z"
                fill={primaryColor}
              />
              <text
                x="56"
                y="94"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontSize="48"
                fill={goldColor}
              >
                W
              </text>
            </g>
          </svg>
        );
      }

      const heightClass =
        variant === 'banner'
          ? 'h-16 sm:h-20 w-auto max-w-full'
          : variant === 'loader'
          ? 'h-14 sm:h-16 w-auto max-w-[90vw]'
          : 'h-9 sm:h-11 w-auto';

      return (
        <svg
          viewBox="0 0 470 126"
          className={`${heightClass} shrink-0 select-none overflow-visible`}
          aria-label="University Wallah"
        >
          <defs>
            <filter id={`uwBannerShadow-${uid}`} x="-10%" y="-15%" width="125%" height="135%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.38" />
            </filter>
          </defs>
          <g filter={`url(#uwBannerShadow-${uid})`}>
            <path
              d="M 14 70 C 12 37, 37 14, 70 15 L 91 25 L 70 34 L 53 27 C 32 31, 18 48, 14 70 Z"
              fill={primaryColor}
            />
            <path
              d="M 22 68 C 21 43, 42 25, 67 27 C 77 28, 85 32, 91 38 L 85 42 C 80 37, 73 34, 65 33 C 45 32, 28 47, 28 67 C 28 87, 45 102, 65 101 C 74 101, 82 97, 88 92 L 92 96 C 85 103, 75 107, 64 107 C 40 107, 21 91, 22 68 Z"
              fill={goldColor}
            />
            <path
              d="M 18 79 C 24 101, 47 115, 72 112 C 84 110, 94 104, 102 94 C 93 102, 83 106, 71 107 C 49 109, 28 97, 18 79 Z"
              fill={primaryColor}
            />
            <line x1="91" y1="25" x2="91" y2="41" stroke={goldDeep} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 88 41 L 94 41 L 96 54 L 86 54 Z" fill={goldColor} />
            <text
              x="30"
              y="78"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="52"
              fill={primaryColor}
            >
              U
            </text>
            <path
              d="M 67 58 C 84 44, 111 45, 116 66 C 117 70, 116 74, 114 77 C 115 71, 114 65, 110 61 C 102 53, 82 53, 67 58 Z"
              fill={primaryColor}
            />
            <text
              x="57"
              y="96"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="49"
              fill={goldColor}
            >
              W
            </text>

            <rect x="131" y="22" width="2.4" height="82" rx="1.2" fill={primaryColor} opacity="0.88" />

            <text
              x="148"
              y="56"
              fontFamily="'Inter', Arial Black, sans-serif"
              fontWeight="900"
              fontSize="39"
              letterSpacing="1.5"
              fill={primaryColor}
            >
              UNIVERSITY
            </text>
            <text
              x="148"
              y="97"
              fontFamily="'Inter', Arial Black, sans-serif"
              fontWeight="900"
              fontSize="43"
              letterSpacing="2"
              fill={goldColor}
            >
              WALLAH
            </text>

            <path
              d="M 164 114 C 245 99, 360 100, 444 110 C 360 106, 245 107, 164 114 Z"
              fill={goldColor}
            />
          </g>
        </svg>
      );
    }

    function UniversityWallahGeometricLoader({ visible, compact = false, darkMode = false, onFinished }) {
      const [phase, setPhase] = useState(0);
      const [fadingOut, setFadingOut] = useState(false);

      useEffect(() => {
        if (!visible) {
          setPhase(0);
          setFadingOut(false);
          return;
        }
        setPhase(0);
        setFadingOut(false);

        const t1 = setTimeout(() => setPhase(1), compact ? 220 : 420);
        const t2 = setTimeout(() => setPhase(2), compact ? 460 : 880);
        const tFade = setTimeout(() => setFadingOut(true), compact ? 920 : 1650);
        const tDone = setTimeout(() => {
          if (onFinished) onFinished();
        }, compact ? 1240 : 2050);

        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(tFade);
          clearTimeout(tDone);
        };
      }, [visible, compact]);

      if (!visible) return null;

      const petals = Array.from({ length: 20 }, (_, i) => i * 18);
      const rings = [30, 41, 52];
      const strokeMain = darkMode ? '#F5F5F4' : '#1c1917';

      return (
        <div
          className={`fixed inset-0 z-[70] flex flex-col items-center justify-center ${
            darkMode ? 'bg-[#0B0A09]' : 'bg-[#FAF7F2]'
          } transition-opacity duration-400 ease-out ${
            fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="relative flex flex-col items-center justify-center select-none px-4">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                {/* Stage 0: Atomic Electron Orbits */}
                <g
                  style={{
                    opacity: phase === 0 ? 1 : 0,
                    transform: phase === 0 ? 'scale(1)' : 'scale(0.86)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <circle cx="100" cy="100" r="7.5" fill={strokeMain} />
                  <g className="animate-uw-spin">
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(-28 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(28 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <ellipse cx="100" cy="100" rx="54" ry="20" transform="rotate(90 100 100)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
                    <circle cx="146" cy="75" r="3.8" fill="#ea580c" />
                    <circle cx="58" cy="122" r="3.6" fill={strokeMain} />
                    <circle cx="100" cy="46" r="3.6" fill={strokeMain} />
                  </g>
                </g>

                {/* Stage 1: Planetary Concentric Orbits */}
                <g
                  style={{
                    opacity: phase === 1 ? 1 : 0,
                    transform: phase === 1 ? 'scale(1)' : phase < 1 ? 'scale(0.88)' : 'scale(1.1)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 440ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <circle cx="100" cy="100" r="10.5" fill={strokeMain} />
                  <g className="animate-uw-spin-rev">
                    <circle cx="100" cy="100" r="28" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="100" cy="100" r="46" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="100" cy="100" r="64" fill="none" stroke={strokeMain} strokeWidth="1.15" />
                    <circle cx="128" cy="100" r="3.5" fill={strokeMain} />
                    <circle cx="66" cy="68" r="5" fill="#ea580c" />
                    <g transform="translate(145, 55)">
                      <circle cx="0" cy="0" r="5.5" fill={strokeMain} />
                      <ellipse cx="0" cy="0" rx="11" ry="3.2" transform="rotate(-25)" fill="none" stroke={strokeMain} strokeWidth="1.1" />
                    </g>
                  </g>
                </g>

                {/* Stage 2: Pure Geometric Fibonacci Rosette Mandala */}
                <g
                  style={{
                    opacity: phase >= 2 ? 1 : 0,
                    transform: phase >= 2 ? 'scale(1)' : 'scale(0.76)',
                    transformOrigin: '100px 100px',
                    transition: 'opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <g className="animate-uw-spin">
                    {rings.map((radius, rIdx) =>
                      petals.map((deg, pIdx) => {
                        const offsetDeg = deg + (rIdx % 2 === 1 ? 9 : 0);
                        const size = rIdx === 0 ? 5.2 : rIdx === 1 ? 6.6 : 8;
                        return (
                          <g
                            key={`${rIdx}-${pIdx}`}
                            transform={`rotate(${offsetDeg} 100 100) translate(100, ${100 - radius})`}
                          >
                            <rect
                              x={-size / 2}
                              y={-size / 2}
                              width={size}
                              height={size}
                              rx="1.6"
                              transform="rotate(45)"
                              fill={rIdx === 2 && pIdx % 5 === 0 ? '#ea580c' : strokeMain}
                            />
                          </g>
                        );
                      })
                    )}
                  </g>
                  {/* Seamless Compact UW Emblem Nestled Inside Mandala Core */}
                  {/* Seamless Compact UW Emblem Dead-Center Inside Mandala Hollow Core (100, 100) */}
                  <g
                    transform="translate(80.5, 81.4) scale(0.30)"
                    style={{
                      opacity: phase >= 2 ? 1 : 0,
                      transition: 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) 80ms',
                    }}
                  >
                    <path
                      d="M 14 68 C 12 36, 36 14, 68 15 L 88 24 L 68 33 L 52 26 C 32 30, 18 47, 14 68 Z"
                      fill={strokeMain}
                    />
                    <path
                      d="M 22 66 C 21 42, 41 24, 65 26 C 75 27, 83 31, 89 37 L 83 41 C 78 36, 71 33, 64 32 C 44 31, 28 46, 28 65 C 28 84, 44 99, 64 98 C 72 98, 80 94, 86 89 L 90 93 C 83 100, 73 104, 63 104 C 39 104, 21 88, 22 66 Z"
                      fill="#FACC15"
                    />
                    <path
                      d="M 18 76 C 24 98, 46 112, 70 109 C 82 107, 92 101, 99 91 C 91 99, 81 103, 69 104 C 48 106, 28 94, 18 76 Z"
                      fill={strokeMain}
                    />
                    <line x1="88" y1="24" x2="88" y2="39" stroke="#EAB308" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M 85 39 L 91 39 L 93 51 L 83 51 Z" fill="#FACC15" />
                    <text
                      x="30"
                      y="76"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      fontWeight="900"
                      fontSize="50"
                      fill={strokeMain}
                    >
                      U
                    </text>
                    <path
                      d="M 65 56 C 82 43, 108 44, 113 64 C 114 68, 113 72, 111 75 C 112 69, 111 63, 107 59 C 99 51, 80 51, 65 56 Z"
                      fill={strokeMain}
                    />
                    <text
                      x="56"
                      y="94"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      fontWeight="900"
                      fontSize="48"
                      fill="#FACC15"
                    >
                      W
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      );
    }

    function App() {
      const [isLoggedIn, setIsLoggedIn] = useState(false);
      const [studentName, setStudentName] = useState('');
      const [selectedBranch, setSelectedBranch] = useState('AIML');
      const [selectedYear, setSelectedYear] = useState('1st Year');
      const [selectedSem, setSelectedSem] = useState('1st Sem');

      const [darkMode, setDarkMode] = useState(() => {
        try {
          return localStorage.getItem('uw_dark_mode') === 'true';
        } catch {
          return false;
        }
      });

      const [pageLoader, setPageLoader] = useState({ visible: true, compact: false });
      const pendingActionRef = useRef(null);

      useEffect(() => {
        if (darkMode) {
          document.body.classList.add('dark-theme');
        } else {
          document.body.classList.remove('dark-theme');
        }
        try {
          localStorage.setItem('uw_dark_mode', String(darkMode));
        } catch {}
      }, [darkMode]);

      const triggerTransitionLoader = (compact = true, onAfter = null) => {
        pendingActionRef.current = onAfter;
        setPageLoader({ visible: true, compact });
      };

      const handleLoaderFinished = () => {
        setPageLoader((prev) => ({ ...prev, visible: false }));
        if (typeof pendingActionRef.current === 'function') {
          const fn = pendingActionRef.current;
          pendingActionRef.current = null;
          fn();
        }
      };

      const [selectedSubjectCode, setSelectedSubjectCode] = useState(null);
      const [activeTab, setActiveTab] = useState('weightage');
      const [priorityFilter, setPriorityFilter] = useState('All');
      const [topicSearch, setTopicSearch] = useState('');
      const [expandedUnits, setExpandedUnits] = useState({ 'Unit 01': true });
      const [expandedTopics, setExpandedTopics] = useState({});

      const [completedTopics, setCompletedTopics] = useState({});
      const [customStudyTasks, setCustomStudyTasks] = useState([
        { id: 't-1', title: 'Revise Unit 01 High-Priority Derivations & Formulas', subject: 'General', done: false },
        { id: 't-2', title: 'Solve 2025 RGPV Past Year Paper Questions', subject: 'General', done: false },
      ]);
      const [newTaskInput, setNewTaskInput] = useState('');
      const [newTaskSubject, setNewTaskSubject] = useState('General');

      const [testSubjectCode, setTestSubjectCode] = useState('');
      const [testUnitFilter, setTestUnitFilter] = useState('All');
      const [testQuestionCount, setTestQuestionCount] = useState(4);
      const [activeMockTest, setActiveMockTest] = useState(null);
      const [mockAnswers, setMockAnswers] = useState({});
      const [mockSubmitted, setMockSubmitted] = useState(false);
      const [isGeneratingTest, setIsGeneratingTest] = useState(false);
      const [testHistory, setTestHistory] = useState([]);
      const [mockQuestionAiExplanations, setMockQuestionAiExplanations] = useState({});
      const [loadingMockQuestionId, setLoadingMockQuestionId] = useState(null);

      const [activeQuestionModal, setActiveQuestionModal] = useState(null);
      const [userAnswerDraft, setUserAnswerDraft] = useState('');
      const [isGeneratingAi, setIsGeneratingAi] = useState(false);
      const [aiEvaluation, setAiEvaluation] = useState(null);
      const [showLecturePlayer, setShowLecturePlayer] = useState(false);

      const [doubtMessages, setDoubtMessages] = useState([]);
      const [doubtInput, setDoubtInput] = useState('');
      const [isAskingDoubt, setIsAskingDoubt] = useState(false);

      const modalScrollRef = useRef(null);

      useEffect(() => {
        if (activeQuestionModal) {
          document.body.style.overflow = 'hidden';
          if (modalScrollRef.current) {
            modalScrollRef.current.scrollTop = 0;
          }
        } else {
          document.body.style.overflow = '';
        }
        return () => {
          document.body.style.overflow = '';
        };
      }, [activeQuestionModal]);

      const availableSubjectCodes = useMemo(() => {
        const branchObj = RGPV_BRANCHES.find((b) => b.id === selectedBranch) || RGPV_BRANCHES[0];
        if (selectedYear === '1st Year') {
          const isPhysicsFirst = branchObj.group === 'Physics';
          if (selectedSem === '1st Sem') {
            return isPhysicsFirst
              ? ['BT-201', 'BT-102', 'BT-203', 'BT-204']
              : ['BT-101', 'BT-102', 'BT-103', 'BT-104', 'BT-105'];
          }
          return isPhysicsFirst
            ? ['BT-101', 'BT-202', 'BT-103', 'BT-104', 'BT-105']
            : ['BT-201', 'BT-202', 'BT-203', 'BT-204'];
        }
        const branchScheme = RGPV_FULL_SCHEME_CATALOG[selectedBranch] || RGPV_FULL_SCHEME_CATALOG.CSE;
        const semSubjects = branchScheme[selectedSem];
        if (semSubjects && semSubjects.length > 0) {
          return semSubjects.map((s) => s.code);
        }
        return ['CS-303', 'BT-202', 'BT-104'];
      }, [selectedBranch, selectedYear, selectedSem]);

      useEffect(() => {
        if (availableSubjectCodes.length > 0 && !availableSubjectCodes.includes(testSubjectCode)) {
          setTestSubjectCode(availableSubjectCodes[0]);
        }
      }, [availableSubjectCodes, testSubjectCode]);

      const currentSubject = selectedSubjectCode ? RGPV_SUBJECT_BANK[selectedSubjectCode] || null : null;

      const allQuestionsForSubject = useMemo(() => {
        if (!currentSubject) return [];
        const list = [];
        (currentSubject.papers || []).forEach((p) => {
          (p.questions || []).forEach((q) => {
            list.push({ ...q, session: p.session });
          });
        });
        return list;
      }, [currentSubject]);

      const openQuestionPractice = (qItem, unitName, topicName) => {
        setActiveQuestionModal({
          subjectCode: currentSubject?.code || 'RGPV',
          subjectName: currentSubject?.name || 'RGPV Subject',
          unit: unitName || qItem.unit,
          topicName: topicName || qItem.topic,
          qNo: qItem.qNo,
          marks: qItem.marks,
          session: qItem.session,
          question: qItem.text,
        });
        setUserAnswerDraft('');
        setAiEvaluation(null);
        setShowLecturePlayer(false);
        setDoubtMessages([]);
        setDoubtInput('');
      };

      const handleRunGeminiAnswer = async (mode = 'generate') => {
        if (!activeQuestionModal) return;
        setIsGeneratingAi(true);
        setAiEvaluation(null);

        const schema = {
          type: 'OBJECT',
          properties: {
            verdict: { type: 'STRING' },
            scoreLabel: { type: 'STRING' },
            definitionSection: { type: 'STRING' },
            formulaBox: { type: 'STRING' },
            detailedSections: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  heading: { type: 'STRING' },
                  content: { type: 'STRING' },
                },
                required: ['heading', 'content'],
              },
            },
            conclusion: { type: 'STRING' },
          },
          required: ['verdict', 'scoreLabel', 'definitionSection', 'formulaBox', 'detailedSections', 'conclusion'],
        };

        const sysPrompt =
          'You are an expert RGPV B.Tech professor writing a full-marks exam answer in English. Answer exactly what the question asks, covering every part of it, with real subject content and never generic filler. ' +
          'For Mathematics questions: give ONLY the derivation and step-by-step calculation with the formula used at each step and a boxed final result. No diagrams, code blocks, applications or theory filler. For other subjects add a diagram only if the topic really needs one. ' +
          'Length must suit the marks (7 marks: about 350-500 words). Structure by question type: theory = definition, explanation, diagram inside a ``` code block using only simple keyboard characters (never \\u escape codes) if useful, advantages/applications; derivation = assumptions and every algebra step; numerical = given, formula, substitution, result with units; programming/algorithm = algorithm, code, example, complexity; comparison = point-wise differences. ' +
          'Use $...$ or $$...$$ for math. formulaBox is raw LaTeX without $ signs; leave it as an empty string if the question has no formula.';

        const userPrompt = `Subject: ${activeQuestionModal.subjectCode} - ${activeQuestionModal.subjectName}
Topic: ${activeQuestionModal.topicName}
Question (${activeQuestionModal.marks} Marks): ${activeQuestionModal.question}
${
  mode === 'evaluate' && userAnswerDraft.trim()
    ? `Student Attempt to Evaluate: "${userAnswerDraft.trim()}". Evaluate the student's attempt fairly in verdict/scoreLabel, then provide the complete full-marks RGPV textbook solution.`
    : `Generate the complete full-marks RGPV university textbook model answer.`
}`;

        try {
          const rawJson = await callGeminiWithRetry(userPrompt, sysPrompt, schema);
          const parsed = JSON.parse(rawJson);
          setAiEvaluation(parsed);
        } catch (err) {
          setAiEvaluation({
            verdict: 'AI answer generate nahi hua',
            scoreLabel: 'Error',
            definitionSection: `Reason: ${err.message}. API key aur internet check karke button dobara dabayein.`,
            formulaBox: '',
            detailedSections: [],
            conclusion: '',
          });
        } finally {
          setIsGeneratingAi(false);
        }
      };

      const handleAskFollowUp = async (presetPrompt) => {
        const query = (presetPrompt || doubtInput).trim();
        if (!query || !activeQuestionModal || isAskingDoubt) return;
        setDoubtMessages((prev) => [...prev, { role: 'user', text: query }]);
        if (!presetPrompt) setDoubtInput('');
        setIsAskingDoubt(true);

        try {
          const sysPrompt =
            'You are an RGPV B.Tech mentor helping a student with a follow-up question on an exam topic. Reply concisely, clearly, and use clean $...$ math notation.';
          const prompt = `Context Question (${activeQuestionModal.subjectCode} - ${activeQuestionModal.topicName}): ${activeQuestionModal.question}\nStudent Follow-Up Request: ${query}`;
          const reply = await callGeminiWithRetry(prompt, sysPrompt, null);
          setDoubtMessages((prev) => [...prev, { role: 'ai', text: reply }]);
        } catch (err) {
          setDoubtMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              text: `AI reply nahi mila: ${err.message}`,
            },
          ]);
        } finally {
          setIsAskingDoubt(false);
        }
      };

      const handleGenerateGeminiMockTest = async () => {
        const sub = RGPV_SUBJECT_BANK[testSubjectCode] || currentSubject || RGPV_SUBJECT_BANK[availableSubjectCodes[0]];
        if (!sub) return;
        setIsGeneratingTest(true);
        setActiveMockTest(null);
        setMockAnswers({});
        setMockSubmitted(false);
        setMockQuestionAiExplanations({});
        setLoadingMockQuestionId(null);

        const unitsText = sub.units
          .filter((u) => testUnitFilter === 'All' || u.unit === testUnitFilter)
          .map((u) => `${u.unit} (${u.title}): ${u.topics.map((t) => t.name).join(', ')}`)
          .join('\n');

        const schema = {
          type: 'OBJECT',
          properties: {
            questions: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  unit: { type: 'STRING' },
                  question: { type: 'STRING' },
                  options: { type: 'ARRAY', items: { type: 'STRING' } },
                  correctIdx: { type: 'INTEGER' },
                  explanation: { type: 'STRING' },
                },
                required: ['unit', 'question', 'options', 'correctIdx', 'explanation'],
              },
            },
          },
          required: ['questions'],
        };

        try {
          const prompt = `Create ${testQuestionCount} conceptual RGPV B.Tech university exam multiple-choice test questions for ${sub.code} (${sub.name}) covering:\n${unitsText}\nEach question must have 4 options and correctIdx (0-3). IMPORTANT: Always write all mathematical equations, derivatives, integrals, and vector operators using proper LaTeX wrapped in $...$ (for example: $\\nabla \\cdot \\mathbf{B} = 0$, $\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}$, $\\frac{\\rho}{\\varepsilon_0}$), NEVER plain ASCII like "div B" or "dB/dt".`;
          const raw = await callGeminiWithRetry(
            prompt,
            'You are an RGPV University examiner creating accurate conceptual engineering exam questions with proper $...$ LaTeX mathematical equations.',
            schema
          );
          const parsed = JSON.parse(raw);
          const formatted = (parsed.questions || []).slice(0, testQuestionCount).map((q, i) => ({
            id: `ai-q-${i}`,
            unit: q.unit || 'Unit 01',
            marks: 7,
            question: q.question,
            options: (q.options || []).slice(0, 4),
            correctIdx: typeof q.correctIdx === 'number' ? q.correctIdx : 0,
            explanation: q.explanation || '',
          }));
          if (formatted.length > 0) {
            setActiveMockTest(formatted);
          } else {
            throw new Error('No questions returned');
          }
        } catch (err) {
          const pool = [];
          sub.units.forEach((u) => {
            if (testUnitFilter !== 'All' && u.unit !== testUnitFilter) return;
            u.topics.forEach((t) => {
              pool.push({
                id: `${u.unit}-${t.name}`,
                unit: u.unit,
                marks: 7,
                question: `In RGPV ${sub.code}, which statement accurately describes ${toProfessionalTopicTitle(
                  t.name
                )}?`,
                options: [
                  `Combines formal physical/mathematical definition, governing equation, and boundary conditions for ${toProfessionalTopicTitle(
                    t.name
                  )}`,
                  `Applies only when all system variables are zero`,
                  `Is independent of boundary and initial conditions`,
                  `Violates conservation of energy and momentum`,
                ],
                correctIdx: 0,
                explanation: `RGPV full-marks solutions for ${toProfessionalTopicTitle(
                  t.name
                )} require stating the governing equation and boundary conditions.`,
              });
            });
          });
          setActiveMockTest(pool.slice(0, testQuestionCount));
        } finally {
          setIsGeneratingTest(false);
        }
      };

      const handleExplainMockQuestionWithAi = async (tq, subjectLabel) => {
        if (!tq || loadingMockQuestionId === tq.id) return;
        setLoadingMockQuestionId(tq.id);
        try {
          const correctOptionText = tq.options?.[tq.correctIdx] || '';
          const sysPrompt =
            'You are an RGPV B.Tech Professor. Provide a clear, concise, exam-oriented step-by-step explanation for this test question using clean $...$ math formatting.';
          const prompt = `Subject: ${subjectLabel} (${tq.unit})\nQuestion: ${tq.question}\nCorrect Option: ${correctOptionText}\nProvide a clear step-by-step explanation of why this option is correct and the key formula/concept involved.`;
          const reply = await callGeminiWithRetry(prompt, sysPrompt, null);
          setMockQuestionAiExplanations((prev) => ({
            ...prev,
            [tq.id]: reply || tq.explanation,
          }));
        } catch (err) {
          setMockQuestionAiExplanations((prev) => ({
            ...prev,
            [tq.id]:
              tq.explanation ||
              `Correct Answer: ${tq.options?.[tq.correctIdx]}. Review the governing definition, formula, and boundary conditions for ${tq.unit}.`,
          }));
        } finally {
          setLoadingMockQuestionId(null);
        }
      };

      const renderThemeToggleButton = () => (
        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label="Toggle Dark Mode"
          className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer ${
            darkMode
              ? 'bg-stone-800 hover:bg-stone-700 border-amber-400/40 text-amber-300 shadow-[0_0_15px_rgba(251,146,60,0.2)]'
              : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-amber-200'
          }`}
        >
          {darkMode ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5 text-amber-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
              <span>Light</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5 text-amber-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
              <span>Dark</span>
            </>
          )}
        </button>
      );

      const renderStudyPlanView = () => {
        const doneTasks = customStudyTasks.filter((t) => t.done).length;
        return (
          <div className="mt-4 space-y-5">
            <div className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-black text-stone-900">
                    My Personal Study Plan & Daily Tasks
                  </h2>
                  <p className="text-xs text-stone-600">
                    Add your own study goals, derivations to practice, or revision targets and check them off.
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-black">
                  {doneTasks}/{customStudyTasks.length} Tasks Completed
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newTaskInput.trim()) return;
                  setCustomStudyTasks((prev) => [
                    {
                      id: `task-${Date.now()}`,
                      title: newTaskInput.trim(),
                      subject: newTaskSubject,
                      done: false,
                    },
                    ...prev,
                  ]);
                  setNewTaskInput('');
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <select
                  value={newTaskSubject}
                  onChange={(e) => setNewTaskSubject(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-bold bg-white"
                >
                  <option value="General">General</option>
                  {availableSubjectCodes.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  placeholder="Add your study task (e.g., Practice Schrodinger 1D Box derivation)..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  + Add Task
                </button>
              </form>

              <div className="space-y-2">
                {customStudyTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3"
                  >
                    <label className="flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          setCustomStudyTasks((prev) =>
                            prev.map((item) =>
                              item.id === task.id ? { ...item, done: !item.done } : item
                            )
                          )
                        }
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span className="px-2 py-0.5 rounded-md bg-stone-900 text-white text-[10px] font-black">
                        {task.subject}
                      </span>
                      <span
                        className={
                          task.done ? 'line-through text-stone-400 font-medium' : 'font-bold text-stone-900'
                        }
                      >
                        {task.title}
                      </span>
                    </label>
                    <button
                      onClick={() =>
                        setCustomStudyTasks((prev) => prev.filter((item) => item.id !== task.id))
                      }
                      className="text-xs font-bold text-stone-400 hover:text-red-600 px-2 py-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {(currentSubject ? [currentSubject] : availableSubjectCodes.map((c) => RGPV_SUBJECT_BANK[c]).filter(Boolean)).map(
              (sub) => (
                <div
                  key={sub.code}
                  className="bg-white rounded-3xl border border-amber-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-stone-900">
                      {sub.code} — {sub.name} Syllabus Checklist
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
                      {sub.units.reduce(
                        (a, u) =>
                          a + u.topics.filter((t) => completedTopics[`${sub.code}::${t.name}`]).length,
                        0
                      )}
                      /{sub.units.reduce((a, u) => a + u.topics.length, 0)} Topics
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {sub.units.map((u) => (
                      <div
                        key={u.unit}
                        className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2"
                      >
                        <div className="text-xs font-black text-orange-800">
                          {u.unit} — {u.title}
                        </div>
                        {u.topics.map((t) => {
                          const key = `${sub.code}::${t.name}`;
                          const checked = !!completedTopics[key];
                          return (
                            <label
                              key={t.name}
                              className="flex items-start gap-2 text-xs text-stone-800 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setCompletedTopics((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="mt-0.5 accent-orange-600"
                              />
                              <span className={checked ? 'line-through text-stone-400' : 'font-medium'}>
                                {toProfessionalTopicTitle(t.name)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        );
      };

      const renderGeminiTestView = () => {
        const activeSub =
          RGPV_SUBJECT_BANK[testSubjectCode] ||
          currentSubject ||
          RGPV_SUBJECT_BANK[availableSubjectCodes[0]];

        return (
          <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-black text-stone-900">
                  Sahayak AI Subject-Wise Test Generator
                </h2>
                <p className="text-xs text-stone-600">
                  Select any subject and unit to generate a fresh RGPV exam test powered by Sahayak AI.
                </p>
              </div>
              {activeMockTest && (
                <button
                  onClick={() => {
                    setActiveMockTest(null);
                    setMockSubmitted(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer"
                >
                  ← Change Subject / Unit
                </button>
              )}
            </div>

            {!activeMockTest ? (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Subject</label>
                    <select
                      value={activeSub?.code || ''}
                      onChange={(e) => {
                        setTestSubjectCode(e.target.value);
                        setTestUnitFilter('All');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      {availableSubjectCodes.map((code) => {
                        const s = RGPV_SUBJECT_BANK[code];
                        if (!s) return null;
                        return (
                          <option key={code} value={code}>
                            {s.code} — {s.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Unit Scope</label>
                    <select
                      value={testUnitFilter}
                      onChange={(e) => setTestUnitFilter(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      <option value="All">All 5 Units (Full Syllabus)</option>
                      {(activeSub?.units || []).map((u) => (
                        <option key={u.unit} value={u.unit}>
                          {u.unit} — {u.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Questions</label>
                    <select
                      value={testQuestionCount}
                      onChange={(e) => setTestQuestionCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white"
                    >
                      <option value={3}>3 Questions (21 Marks)</option>
                      <option value={4}>4 Questions (28 Marks)</option>
                      <option value={5}>5 Questions (35 Marks)</option>
                      <option value={10}>Full Paper (10 Questions • 70 Marks)</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerateGeminiMockTest}
                  disabled={isGeneratingTest}
                  className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingTest
                    ? 'Sahayak AI is generating your test...'
                    : '✨ Generate Test with Sahayak AI'}
                </button>

                {isGeneratingTest && (
                  <div className="p-6 rounded-2xl bg-white border border-sky-200/90 shadow-sm flex flex-col items-center justify-center text-center space-y-3 animate-fade-up">
                    <div className="relative w-24 h-24 rounded-3xl bg-white flex items-center justify-center">
                      <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-teal-300/35 via-sky-300/35 to-blue-400/35 blur-xl animate-galaxy-flash pointer-events-none" />
                      <svg viewBox="0 0 100 100" className="relative w-20 h-20 overflow-visible">
                        <defs>
                          <linearGradient id="galaxyMainGradTest" x1="15%" y1="10%" x2="85%" y2="90%">
                            <stop offset="0%" stopColor="#14B8A6" />
                            <stop offset="50%" stopColor="#0EA5E9" />
                            <stop offset="100%" stopColor="#3B82F6" />
                          </linearGradient>
                          <linearGradient id="galaxyClusterGrad1Test" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="100%" stopColor="#2563EB" />
                          </linearGradient>
                          <linearGradient id="galaxyClusterGrad2Test" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60A5FA" />
                            <stop offset="100%" stopColor="#4F46E5" />
                          </linearGradient>
                        </defs>
                        <path
                          className="animate-galaxy-tiny"
                          fill="#93C5FD"
                          d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                        />
                        <path
                          className="animate-galaxy-main"
                          fill="url(#galaxyMainGradTest)"
                          d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                        />
                        <path
                          className="animate-galaxy-cluster-a"
                          fill="url(#galaxyClusterGrad1Test)"
                          d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                        />
                        <path
                          className="animate-galaxy-cluster-b"
                          fill="url(#galaxyClusterGrad2Test)"
                          d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                        />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                        Sahayak AI is crafting your RGPV mock test...
                      </div>
                      <div className="text-xs text-stone-500">
                        Selecting high-weightage questions, formulas & concept checks
                      </div>
                    </div>
                  </div>
                )}

                {testHistory.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-stone-100">
                    <div className="text-xs font-black text-stone-700">Completed AI Test Scores</div>
                    {testHistory.map((h, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-stone-900">
                          {h.subject} ({h.scope})
                        </span>
                        <span className="font-black text-emerald-700">
                          Score: {h.score}/{h.total} Marks
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {activeMockTest.map((tq, qIdx) => (
                  <div
                    key={tq.id}
                    className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2.5"
                  >
                    <div className="text-xs font-bold text-orange-800">
                      Question {qIdx + 1} • {tq.unit} [{tq.marks} Marks]
                    </div>
                    <div className="text-sm font-bold text-stone-900">
                      <MathRichText text={tq.question} inline />
                    </div>
                    <div className="space-y-1.5">
                      {tq.options.map((opt, oIdx) => {
                        const chosen = mockAnswers[tq.id] === oIdx;
                        const isRight = mockSubmitted && tq.correctIdx === oIdx;
                        const isWrong = mockSubmitted && chosen && tq.correctIdx !== oIdx;
                        return (
                          <button
                            key={oIdx}
                            disabled={mockSubmitted}
                            onClick={() =>
                              setMockAnswers((prev) => ({ ...prev, [tq.id]: oIdx }))
                            }
                            className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition ${
                              isRight
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                                : isWrong
                                ? 'bg-red-100 border-red-400 text-red-900'
                                : chosen
                                ? 'bg-orange-100 border-orange-500 text-orange-950 font-bold'
                                : 'bg-white border-stone-200 hover:bg-amber-50'
                            }`}
                          >
                            <MathRichText text={opt} inline />
                          </button>
                        );
                      })}
                    </div>

                    {mockSubmitted && (
                      <div className="space-y-2 pt-1">
                        {tq.explanation && (
                          <div className="p-2.5 rounded-xl bg-white border border-emerald-200 text-xs text-stone-700">
                            <strong className="text-emerald-800">Quick Key: </strong>
                            <MathRichText text={tq.explanation} inline />
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            onClick={() =>
                              handleExplainMockQuestionWithAi(
                                tq,
                                `${activeSub?.code || 'RGPV'} — ${activeSub?.name || ''}`
                              )
                            }
                            disabled={loadingMockQuestionId === tq.id}
                            className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            {loadingMockQuestionId === tq.id
                              ? 'Generating AI Explanation...'
                              : mockQuestionAiExplanations[tq.id]
                              ? '↻ Regenerate AI Explanation'
                              : '✨ AI Explanation'}
                          </button>
                        </div>

                        {loadingMockQuestionId === tq.id && (
                          <div className="p-4 rounded-2xl bg-white border border-sky-200/90 flex items-center gap-3 animate-fade-up">
                            <svg viewBox="0 0 100 100" className="w-10 h-10 shrink-0 overflow-visible">
                              <path
                                className="animate-galaxy-tiny"
                                fill="#93C5FD"
                                d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                              />
                              <path
                                className="animate-galaxy-main"
                                fill="#0EA5E9"
                                d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                              />
                              <path
                                className="animate-galaxy-cluster-a"
                                fill="#2563EB"
                                d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                              />
                              <path
                                className="animate-galaxy-cluster-b"
                                fill="#4F46E5"
                                d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                              />
                            </svg>
                            <div className="text-xs font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                              Sahayak AI is writing step-by-step explanation...
                            </div>
                          </div>
                        )}

                        {mockQuestionAiExplanations[tq.id] && loadingMockQuestionId !== tq.id && (
                          <div className="p-3.5 rounded-2xl bg-white border border-orange-200 space-y-1.5 animate-fade-up">
                            <div className="text-[11px] font-black uppercase tracking-wider text-orange-700">
                              ✨ Sahayak AI Step-by-Step Explanation
                            </div>
                            <MathRichText text={mockQuestionAiExplanations[tq.id]} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {!mockSubmitted ? (
                  <button
                    onClick={() => {
                      setMockSubmitted(true);
                      const earned = activeMockTest.reduce(
                        (acc, q) => acc + (mockAnswers[q.id] === q.correctIdx ? q.marks : 0),
                        0
                      );
                      const maxMarks = activeMockTest.reduce((acc, q) => acc + q.marks, 0);
                      setTestHistory((prev) => [
                        {
                          subject: `${activeSub?.code} — ${activeSub?.name}`,
                          scope: testUnitFilter,
                          score: earned,
                          total: maxMarks,
                        },
                        ...prev,
                      ]);
                    }}
                    className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-black cursor-pointer"
                  >
                    Submit Test & View Score
                  </button>
                ) : (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-black text-emerald-950">
                      Final Score:{' '}
                      {activeMockTest.reduce(
                        (acc, q) => acc + (mockAnswers[q.id] === q.correctIdx ? q.marks : 0),
                        0
                      )}{' '}
                      / {activeMockTest.reduce((acc, q) => acc + q.marks, 0)} Marks
                    </div>
                    <button
                      onClick={handleGenerateGeminiMockTest}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Generate New AI Test
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      };

      const renderProfileView = () => {
        const branchInfo = RGPV_BRANCHES.find((b) => b.id === selectedBranch);
        return (
          <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-13 h-13 p-1.5 rounded-2xl bg-[#1C1917] border border-amber-400/40 flex items-center justify-center shadow-sm">
                  <UniversityWallahLogo variant="emblem" darkText={false} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-stone-900">{studentName}</h2>
                  <p className="text-xs font-bold text-orange-700">
                    Branch: {branchInfo?.name || selectedBranch} • {selectedYear} ({selectedSem})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
              >
                Edit Profile / Branch
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-orange-700">
                  {Object.values(completedTopics).filter(Boolean).length}
                </div>
                <div className="text-[11px] font-bold text-stone-600">Topics Completed</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-stone-900">{testHistory.length}</div>
                <div className="text-[11px] font-bold text-stone-600">AI Tests Taken</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xl font-black text-emerald-700">
                  {customStudyTasks.filter((t) => t.done).length}/{customStudyTasks.length}
                </div>
                <div className="text-[11px] font-bold text-stone-600">Study Tasks Done</div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-black text-stone-800 uppercase tracking-wider">
                Subject-Wise Preparation Progress
              </div>
              {availableSubjectCodes.map((code) => {
                const sub = RGPV_SUBJECT_BANK[code];
                if (!sub) return null;
                const total = sub.units.reduce((a, u) => a + u.topics.length, 0);
                const done = sub.units.reduce(
                  (a, u) => a + u.topics.filter((t) => completedTopics[`${code}::${t.name}`]).length,
                  0
                );
                const pct = Math.round((done / Math.max(1, total)) * 100);
                return (
                  <div
                    key={code}
                    className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-stone-900">
                        {sub.code} — {sub.name}
                      </span>
                      <span className="font-bold text-orange-700">
                        {done}/{total} Topics ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div
                        className="h-full bg-orange-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      };

      const renderBottomNav = (insideSubject = false) => {
        const tabs = insideSubject
          ? [
              {
                id: 'pyqs',
                label: 'Session PYQs',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                ),
              },
              {
                id: 'weightage',
                label: 'Weightage',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                ),
              },
              {
                id: 'planner',
                label: 'Study Plan',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                id: 'test',
                label: 'AI Test',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                ),
              },
              {
                id: 'profile',
                label: 'Profile',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                ),
              },
            ]
          : [
              {
                id: 'weightage',
                label: 'Subjects',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                ),
              },
              {
                id: 'planner',
                label: 'Study Plan',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                id: 'test',
                label: 'AI Test',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                ),
              },
              {
                id: 'profile',
                label: 'Profile',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                ),
              },
            ];

        return (
          <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-amber-200 px-2 sm:px-4 py-1.5 shadow-lg">
            <div
              className={`max-w-2xl mx-auto grid ${
                insideSubject ? 'grid-cols-5' : 'grid-cols-4'
              } gap-1`}
            >
              {tabs.map((tab) => {
                const isActive =
                  activeTab === tab.id ||
                  (!insideSubject && tab.id === 'weightage' && activeTab === 'pyqs');
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (tab.id !== activeTab) {
                        triggerTransitionLoader(true, () => setActiveTab(tab.id));
                      }
                    }}
                    className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-xs font-black transition cursor-pointer ${
                      isActive
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-stone-600 hover:bg-amber-50'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        );
      };

      if (!isLoggedIn) {
        return (
          <div className="uw-login min-h-screen text-stone-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            <UniversityWallahGeometricLoader
              visible={pageLoader.visible}
              compact={pageLoader.compact}
              darkMode={darkMode}
              onFinished={handleLoaderFinished}
            />

            {/* Ambient Decorative Glow Orbs */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl" />

            <div
              className={`relative z-10 w-full max-w-4xl rounded-[2rem] border border-amber-200/90 bg-white shadow-2xl overflow-hidden grid lg:grid-cols-12 transition-opacity duration-300 ${
                pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {/* Left Showcase Hero Panel */}
              <div className="lg:col-span-5 bg-[#161412] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full bg-orange-600/20 blur-2xl" />
                <div className="pointer-events-none absolute top-10 -left-10 w-40 h-40 rounded-full bg-amber-400/10 blur-2xl" />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-amber-300 text-[11px] font-extrabold tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      RGPV B.Tech Hub
                    </span>
                  </div>

                  <div className="py-1">
                    <UniversityWallahLogo variant="banner" darkText={false} />
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug">
                      A place you find all your study needs
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                      Master RGPV semester exams with unit-wise PYQ weightage, textbook derivations, Sahayak AI evaluation &amp; custom mock tests.
                    </p>
                  </div>
                </div>

                {/* Feature Highlights */}
                <div className="relative mt-6 pt-5 border-t border-stone-800/90 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 text-amber-300 flex items-center justify-center text-xs font-black shrink-0">
                      PYQ
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Unit-Wise Weightage &amp; Trends</div>
                      <div className="text-[11px] text-stone-400">High-frequency RGPV exam topics</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 flex items-center justify-center text-xs font-black shrink-0">
                      AI
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Claude Textbook Solutions &amp; Tests</div>
                      <div className="text-[11px] text-stone-400">Step-by-step derivations &amp; instant mock tests</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center text-xs font-black shrink-0">
                      70M
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-100">Smart Planner &amp; Video Lectures</div>
                      <div className="text-[11px] text-stone-400">Track syllabus progress across all units</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Student Login Form */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-orange-600">
                      Student Portal Access
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-stone-900 mt-0.5">
                      Welcome Back, Engineer
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Personalize your branch &amp; semester dashboard in seconds
                    </p>
                  </div>
                  {renderThemeToggleButton()}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!studentName.trim()) return;
                    triggerTransitionLoader(true, () => setIsLoggedIn(true));
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                      Student Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3.5 flex items-center text-stone-400 pointer-events-none">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                      </span>
                      <input
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Vedant Mishra"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl border border-stone-300 text-sm font-semibold focus:outline-none focus:border-orange-500 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                      Engineering Branch{selectedYear !== '1st Year' ? ' (abhi sirf CSE - AI & ML)' : ''}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {RGPV_BRANCHES.filter((b) => selectedYear === '1st Year' || b.id === 'AIML').map((b) => {
                        const active = selectedBranch === b.id;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setSelectedBranch(b.id)}
                            className={`px-2.5 py-2 rounded-xl border text-left transition cursor-pointer ${
                              active
                                ? 'bg-orange-600 border-orange-600 text-white shadow-xs'
                                : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                            }`}
                          >
                            <div className="text-xs font-black leading-tight">{b.id}</div>
                            <div
                              className={`text-[10px] truncate mt-0.5 ${
                                active ? 'text-amber-100' : 'text-stone-500'
                              }`}
                            >
                              {b.name.replace(/\s*\([^)]*\)/, '')}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                        Academic Year
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {Object.keys(SEMESTERS_BY_YEAR).map((yr) => {
                          const active = selectedYear === yr;
                          return (
                            <button
                              key={yr}
                              type="button"
                              onClick={() => {
                                setSelectedYear(yr);
                                if (yr !== '1st Year') setSelectedBranch('AIML');
                                setSelectedSem(SEMESTERS_BY_YEAR[yr][0]);
                              }}
                              className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                                active
                                  ? 'bg-stone-900 border-stone-900 text-amber-300 shadow-2xs'
                                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                              }`}
                            >
                              {yr}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                        Semester
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(SEMESTERS_BY_YEAR[selectedYear] || ['1st Sem']).map((sem) => {
                          const active = selectedSem === sem;
                          return (
                            <button
                              key={sem}
                              type="button"
                              onClick={() => setSelectedSem(sem)}
                              className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                                active
                                  ? 'bg-stone-900 border-stone-900 text-amber-300 shadow-2xs'
                                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-orange-400'
                              }`}
                            >
                              {sem}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-black text-sm tracking-wide shadow-lg shadow-orange-600/25 transition transform active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Login</span>
                    <span className="text-base leading-none">→</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
      }

      if (!currentSubject) {
        return (
          <div className="min-h-screen bg-[#FAF7F2] text-stone-900 pb-24">
            <UniversityWallahGeometricLoader
              visible={pageLoader.visible}
              compact={pageLoader.compact}
              darkMode={darkMode}
              onFinished={handleLoaderFinished}
            />
            <div
              className={`transition-opacity duration-300 ${
                pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <header className="sticky top-0 z-30 bg-[#1C1917] text-white px-4 py-2.5 shadow-md border-b border-stone-800">
                <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <UniversityWallahLogo variant="header-home" darkText={false} />
                    <div className="hidden sm:block border-l border-stone-700 pl-3">
                      <div className="font-extrabold text-xs text-amber-300 leading-tight">
                        RGPV PYQ Planner
                      </div>
                      <div className="text-[11px] text-stone-300">
                        {selectedYear} • {selectedSem} • {studentName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {renderThemeToggleButton()}
                    <button
                      onClick={() => setIsLoggedIn(false)}
                      className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-bold text-amber-200 cursor-pointer"
                    >
                      {selectedBranch} • {selectedSem} ✎
                    </button>
                  </div>
                </div>
              </header>

              <div className="max-w-3xl mx-auto px-4 pt-6 space-y-4">
                {(activeTab === 'weightage' || activeTab === 'pyqs') && (
                  <>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-stone-900">
                        Select Your Subject
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                        Tap any subject below to explore Unit-Wise Weightage, Solved PYQs & Revision Plan
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      {availableSubjectCodes.map((code, idx) => {
                        const sub = RGPV_SUBJECT_BANK[code];
                        if (!sub) return null;
                        const totalTopics = sub.units.reduce((acc, u) => acc + u.topics.length, 0);
                        return (
                          <button
                            key={code}
                            onClick={() => {
                              triggerTransitionLoader(true, () => {
                                setSelectedSubjectCode(code);
                                setActiveTab('weightage');
                                setExpandedUnits({ 'Unit 01': true });
                              });
                            }}
                            className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white border border-amber-200 hover:border-orange-500 hover:bg-amber-50/40 shadow-xs transition flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <div className="flex items-start sm:items-center gap-3.5">
                              <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-800 group-hover:bg-orange-600 group-hover:text-white font-black text-sm flex items-center justify-center shrink-0 transition">
                                0{idx + 1}
                              </div>
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-white text-[11px] font-black">
                                    {sub.code}
                                  </span>
                                  <span className="text-xs font-bold text-orange-700">
                                    {sub.units.length} Units • {totalTopics} Key Topics • {sub.credits} Credits
                                  </span>
                                </div>
                                <div className="text-base sm:text-lg font-black text-stone-900 group-hover:text-orange-700 transition">
                                  {sub.name}
                                </div>
                              </div>
                            </div>
                            <span className="px-3.5 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold whitespace-nowrap shadow-2xs">
                              Open →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {activeTab === 'planner' && renderStudyPlanView()}
                {activeTab === 'test' && (<><MockPaper onSolve={openQuestionPractice} />{renderGeminiTestView()}</>)}
                {activeTab === 'profile' && renderProfileView()}
              </div>

              {renderBottomNav(false)}
            </div>
          </div>
        );
      }

      const activeLecture = activeQuestionModal
        ? findBestRGPVLecture(activeQuestionModal.subjectCode, activeQuestionModal.topicName)
        : null;

      return (
        <div className="min-h-screen bg-[#FAF7F2] text-stone-900 pb-24">
          <UniversityWallahGeometricLoader
            visible={pageLoader.visible}
            compact={pageLoader.compact}
            darkMode={darkMode}
            onFinished={handleLoaderFinished}
          />
          <div
            className={`transition-opacity duration-300 ${
              pageLoader.visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <header className="sticky top-0 z-30 bg-[#1C1917] text-white px-4 py-2.5 shadow-md border-b border-stone-800">
              <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <UniversityWallahLogo variant="header-sub" darkText={false} />
                  <div className="hidden sm:block border-l border-stone-700 pl-3">
                    <div className="font-extrabold text-xs text-amber-300 leading-tight">
                      RGPV PYQ Planner
                    </div>
                    <div className="text-[11px] text-stone-300">
                      {selectedYear} • {selectedSem} • {studentName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {renderThemeToggleButton()}
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-bold text-amber-200 cursor-pointer"
                  >
                    {selectedBranch} • {selectedSem} ✎
                  </button>
                </div>
              </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <button
                  onClick={() => {
                    triggerTransitionLoader(true, () => setSelectedSubjectCode(null));
                  }}
                  className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
                >
                  ← All Subjects
                </button>
                <div className="px-3.5 py-1.5 rounded-xl bg-orange-100 text-orange-900 text-xs font-black">
                  {currentSubject.code} — {currentSubject.name}
                </div>
              </div>

              {activeTab === 'weightage' && (
                <div className="mt-4 bg-white rounded-3xl border border-amber-200 p-4 sm:p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-stone-900">
                        Unit-Wise Topic Weightage & Past RGPV Questions
                      </h2>
                      <p className="text-xs text-stone-500">
                        Expand any unit to view high-frequency topics and solve previous year questions
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {['All', 'High', 'Medium'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setPriorityFilter(lvl)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            priorityFilter === lvl
                              ? 'bg-stone-900 text-white'
                              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Search topic in units..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-orange-500"
                  />

                  <div className="space-y-4">
                    {currentSubject.units.map((u) => {
                      const isUnitOpen = !!expandedUnits[u.unit];
                      const filteredTopics = u.topics.filter((t) => {
                        const matchPrio = priorityFilter === 'All' || t.priority === priorityFilter;
                        const matchQuery =
                          !topicSearch.trim() ||
                          t.name.toLowerCase().includes(topicSearch.toLowerCase());
                        return matchPrio && matchQuery;
                      });

                      if (filteredTopics.length === 0) return null;

                      return (
                        <div
                          key={u.unit}
                          className="rounded-2xl border border-amber-200/90 bg-[#FFFDF9] overflow-hidden"
                        >
                          <button
                            onClick={() =>
                              setExpandedUnits((prev) => ({ ...prev, [u.unit]: !prev[u.unit] }))
                            }
                            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-amber-50/60 transition cursor-pointer"
                          >
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-white text-[11px] font-black">
                                  {u.unit}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-orange-100 text-orange-800 text-[11px] font-bold">
                                  Unit Weightage: ~{u.weightage}% ({u.topics.length} Topics)
                                </span>
                              </div>
                              <div className="text-base font-black text-stone-900">{u.title}</div>
                            </div>
                            <span className="text-xs font-bold text-stone-600 px-2.5 py-1 rounded-lg bg-white border border-stone-200">
                              {isUnitOpen ? '▲' : '▼'}
                            </span>
                          </button>

                          {isUnitOpen && (
                            <div className="p-4 pt-1 space-y-3 border-t border-amber-100 max-h-[62vh] overflow-y-auto overscroll-contain">
                              {filteredTopics.map((topic) => {
                                const topicKey = `${u.unit}::${topic.name}`;
                                const isTopicOpen = expandedTopics[topicKey] !== false;
                                const matchingQuestions = allQuestionsForSubject.filter(
                                  (q) =>
                                    q.unit === u.unit &&
                                    (q.topic.toLowerCase() === topic.name.toLowerCase() ||
                                      q.topic.toLowerCase().includes(topic.name.toLowerCase().slice(0, 14)))
                                );

                                return (
                                  <div
                                    key={topic.name}
                                    className="rounded-2xl bg-white border border-amber-200 p-4 space-y-3 shadow-2xs"
                                  >
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                      <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                          <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 text-[11px] font-bold">
                                            {topic.priority} Priority
                                          </span>
                                          <span className="text-xs font-bold text-orange-700">
                                            Weightage: {topic.weightage}%
                                          </span>
                                        </div>
                                        <h3 className="text-sm sm:text-base font-black text-stone-900">
                                          {toProfessionalTopicTitle(topic.name)}
                                        </h3>
                                      </div>
                                      <div className="text-right text-xs">
                                        <div className="font-bold text-stone-700">
                                          Asked {topic.askedCount}× in PYQs
                                        </div>
                                        <div className="text-[11px] text-stone-500">
                                          Jan/Dec: {topic.janDecCount} • May/June: {topic.mayJuneCount}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="w-full h-1.5 rounded-full bg-amber-100 overflow-hidden">
                                      <div
                                        className="h-full bg-orange-500 rounded-full"
                                        style={{ width: `${Math.min(100, topic.weightage * 4)}%` }}
                                      />
                                    </div>

                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-stone-500 font-medium">
                                        Section: {topic.section}
                                      </span>
                                      <button
                                        onClick={() =>
                                          setExpandedTopics((prev) => ({
                                            ...prev,
                                            [topicKey]: !isTopicOpen,
                                          }))
                                        }
                                        className="font-bold text-orange-700 hover:underline cursor-pointer"
                                      >
                                        {isTopicOpen
                                          ? 'Hide Past Questions ▲'
                                          : `View Past RGPV Questions (${matchingQuestions.length}) ▼`}
                                      </button>
                                    </div>

                                    {isTopicOpen && (
                                      <div className="space-y-2 pt-1">
                                        {(matchingQuestions.length > 0
                                          ? matchingQuestions
                                          : []
                                        ).map((qItem) => (
                                          <div
                                            key={qItem.id}
                                            className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                          >
                                            <div className="space-y-1">
                                              <div className="text-[11px] font-bold text-orange-800">
                                                {qItem.session} • {qItem.section}
                                              </div>
                                              <div className="text-xs sm:text-sm font-medium text-stone-900">
                                                <span className="font-bold">{qItem.qNo}</span> [{qItem.marks}M]{' '}
                                                <MathRichText text={qItem.text} inline />
                                              </div>
                                            </div>
                                            <button
                                              onClick={() =>
                                                openQuestionPractice(qItem, u.unit, topic.name)
                                              }
                                              className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold whitespace-nowrap shadow-xs cursor-pointer"
                                            >
                                              Practice & AI Solution
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'pyqs' && (
                <div className="mt-4 space-y-4">
                  {currentSubject.papers.map((paper) => (
                    <div
                      key={paper.session}
                      className="bg-white rounded-3xl border border-amber-200 p-5 shadow-xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-black text-stone-900">{paper.session}</h3>
                        <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
                          {paper.questions.length} Solved PYQs
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {paper.questions.map((q) => (
                          <div
                            key={q.id}
                            className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-[11px] font-bold text-orange-800">
                                {q.unit} • {toProfessionalTopicTitle(q.topic)}
                              </div>
                              <div className="text-sm font-medium text-stone-900 mt-0.5">
                                <strong>{q.qNo}</strong> [{q.marks}M] <MathRichText text={q.text} inline />
                              </div>
                            </div>
                            <button
                              onClick={() =>
                                openQuestionPractice({ ...q, session: paper.session }, q.unit, q.topic)
                              }
                              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                            >
                              Solve & View Answer
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'planner' && renderStudyPlanView()}
              {activeTab === 'test' && (<><MockPaper onSolve={openQuestionPractice} />{renderGeminiTestView()}</>)}
              {activeTab === 'profile' && renderProfileView()}
            </div>

            {renderBottomNav(true)}

            {activeQuestionModal && (
              <div
                ref={modalScrollRef}
                onWheel={(e) => e.stopPropagation()}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs overflow-y-auto overscroll-contain flex items-start justify-center p-3 sm:p-5"
              >
                <div className="w-full max-w-3xl bg-white rounded-3xl border border-amber-200 shadow-2xl p-4 sm:p-6 my-2 space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                    <div>
                      <div className="text-xs font-extrabold text-orange-700">
                        {activeQuestionModal.subjectCode} • {activeQuestionModal.session} •{' '}
                        {activeQuestionModal.marks} Marks
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-stone-900 mt-0.5">
                        {toProfessionalTopicTitle(activeQuestionModal.topicName)}
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveQuestionModal(null)}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer"
                    >
                      Close ✕
                    </button>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-sm font-semibold text-stone-900">
                    <span className="font-black text-orange-800 mr-1.5">
                      {activeQuestionModal.qNo} [{activeQuestionModal.marks}M]
                    </span>
                    <MathRichText text={activeQuestionModal.question} inline />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      Write Your Answer (Optional — or click Full Model Answer)
                    </label>
                    <textarea
                      rows={3}
                      value={userAnswerDraft}
                      onChange={(e) => setUserAnswerDraft(e.target.value)}
                      placeholder="Type your derivation, points, or numerical steps here..."
                      className="w-full p-3 rounded-2xl border border-stone-300 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleRunGeminiAnswer('evaluate')}
                      disabled={isGeneratingAi}
                      className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAi ? 'Generating Sahayak AI...' : '✨ Evaluate with Sahayak AI'}
                    </button>
                    <button
                      onClick={() => handleRunGeminiAnswer('generate')}
                      disabled={isGeneratingAi}
                      className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAi ? 'Generating Claude Answer...' : '★ Sahayak AI Full Answer'}
                    </button>
                    <button
                      onClick={() => setShowLecturePlayer((prev) => !prev)}
                      className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                    >
                      {showLecturePlayer ? 'Hide Video Lecture' : '▶ Watch YouTube Lecture'}
                    </button>
                  </div>

                  {showLecturePlayer && activeLecture && (
                    <div className="rounded-2xl bg-stone-900 text-white p-3.5 space-y-2.5 animate-fade-up">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold text-amber-300">
                          ▶ {activeLecture.title}
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={`https://www.youtube.com/@EdvaraOfficial/search?query=${encodeURIComponent(String(activeLecture.title || '').split('—')[0].trim())}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-[11px] font-bold text-white"
                          >
                            Watch on YouTube ↗
                          </a>
                          <a
                            href="https://www.youtube.com/@EdvaraOfficial/playlists"
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-stone-700 hover:bg-stone-600 text-[11px] font-bold text-amber-200"
                          >
                            Full Playlist ↗
                          </a>
                        </div>
                      </div>
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                        <a className="w-full h-full flex flex-col items-center justify-center gap-2 text-center p-4 text-amber-200 font-bold" href={`https://www.youtube.com/@EdvaraOfficial/search?query=${encodeURIComponent(String(activeLecture.title || '').split('—')[0].trim())}`} target="_blank" rel="noreferrer"><span className="text-4xl">▶</span><span>Edvara channel par is topic ke videos dekhein</span></a>
                      </div>
                    </div>
                  )}

                  {isGeneratingAi && (
                    <div className="p-6 rounded-2xl bg-white border border-sky-200/90 shadow-sm flex flex-col items-center justify-center text-center space-y-3 animate-fade-up">
                      <div className="relative w-24 h-24 rounded-3xl bg-white flex items-center justify-center">
                        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-teal-300/35 via-sky-300/35 to-blue-400/35 blur-xl animate-galaxy-flash pointer-events-none" />
                        <svg viewBox="0 0 100 100" className="relative w-20 h-20 overflow-visible">
                          <defs>
                            <linearGradient id="galaxyMainGrad" x1="15%" y1="10%" x2="85%" y2="90%">
                              <stop offset="0%" stopColor="#14B8A6" />
                              <stop offset="50%" stopColor="#0EA5E9" />
                              <stop offset="100%" stopColor="#3B82F6" />
                            </linearGradient>
                            <linearGradient id="galaxyClusterGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#38BDF8" />
                              <stop offset="100%" stopColor="#2563EB" />
                            </linearGradient>
                            <linearGradient id="galaxyClusterGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#60A5FA" />
                              <stop offset="100%" stopColor="#4F46E5" />
                            </linearGradient>
                          </defs>
                          <path
                            className="animate-galaxy-tiny"
                            fill="#93C5FD"
                            d="M 18 16 Q 18 24 26 24 Q 18 24 18 32 Q 18 24 10 24 Q 18 24 18 16 Z"
                          />
                          <path
                            className="animate-galaxy-main"
                            fill="url(#galaxyMainGrad)"
                            d="M 46 14 Q 46 38 70 38 Q 46 38 46 62 Q 46 38 22 38 Q 46 38 46 14 Z"
                          />
                          <path
                            className="animate-galaxy-cluster-a"
                            fill="url(#galaxyClusterGrad1)"
                            d="M 60 56 Q 60 71 75 71 Q 60 71 60 86 Q 60 71 45 71 Q 60 71 60 56 Z"
                          />
                          <path
                            className="animate-galaxy-cluster-b"
                            fill="url(#galaxyClusterGrad2)"
                            d="M 80 46 Q 80 58 92 58 Q 80 58 80 70 Q 80 58 68 58 Q 80 58 80 46 Z"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-black bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 bg-clip-text text-transparent">
                          Sahayak AI is evaluating & writing your answer...
                        </div>
                        <div className="text-xs text-stone-500">
                          Structuring definition, labeled diagram, equations & RGPV exam steps
                        </div>
                      </div>
                    </div>
                  )}

                  {aiEvaluation && !isGeneratingAi && (
                    <div className="space-y-4 pt-2 animate-fade-up">
                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                        <div className="text-xs sm:text-sm font-black text-emerald-950">
                          ✓ {aiEvaluation.verdict}
                        </div>
                        <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white text-xs font-black">
                          {aiEvaluation.scoreLabel}
                        </span>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-amber-200 space-y-2">
                        <div className="text-[11px] font-black uppercase tracking-wider text-orange-700">
                          Definition & Introduction
                        </div>
                        <MathRichText text={aiEvaluation.definitionSection} />
                      </div>

                      <RGPVExamDiagramCard
                        topicName={activeQuestionModal.topicName}
                        questionText={activeQuestionModal.question}
                      />

                      {aiEvaluation.formulaBox && (
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
                          <div className="text-[11px] font-black uppercase tracking-wider text-orange-800">
                            Governing Formula
                          </div>
                          <MathRichText text={`$$${aiEvaluation.formulaBox}$$`} />
                        </div>
                      )}

                      <div className="space-y-3">
                        {(aiEvaluation.detailedSections || []).map((sec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2"
                          >
                            <h4 className="text-sm font-black text-stone-900">{sec.heading}</h4>
                            <MathRichText text={sec.content} />
                          </div>
                        ))}
                      </div>

                      {aiEvaluation.conclusion && (
                        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                          <div className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
                            Conclusion
                          </div>
                          <MathRichText text={aiEvaluation.conclusion} />
                        </div>
                      )}

                      <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-black text-stone-900">
                            Ask Doubt / Follow-Up Chat
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              onClick={() =>
                                handleAskFollowUp('Give a short-form 5-bullet revision summary of this answer.')
                              }
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-[11px] font-bold text-stone-700 cursor-pointer"
                            >
                              + Short-form summary
                            </button>
                            <button
                              onClick={() =>
                                handleAskFollowUp('Give key RGPV exam scoring tips and common mistakes to avoid.')
                              }
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-[11px] font-bold text-stone-700 cursor-pointer"
                            >
                              + RGPV exam tips
                            </button>
                          </div>
                        </div>

                        {doubtMessages.length > 0 && (
                          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                            {doubtMessages.map((msg, mIdx) => (
                              <div
                                key={mIdx}
                                className={`p-3 rounded-xl text-xs ${
                                  msg.role === 'user'
                                    ? 'bg-stone-900 text-white ml-8 font-medium'
                                    : 'bg-white border border-amber-200 text-stone-800 mr-4'
                                }`}
                              >
                                {msg.role === 'user' ? msg.text : <MathRichText text={msg.text} />}
                              </div>
                            ))}
                          </div>
                        )}

                        {isAskingDoubt && (
                          <div className="text-xs font-bold text-orange-700 animate-pulse">
                            Sahayak AI is typing your reply...
                          </div>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleAskFollowUp();
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            value={doubtInput}
                            onChange={(e) => setDoubtInput(e.target.value)}
                            placeholder="Ask your doubt or request a short-form summary..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="submit"
                            disabled={isAskingDoubt || !doubtInput.trim()}
                            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black cursor-pointer disabled:opacity-50"
                          >
                            Send ↑
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }


    (function () {
      const RAW = String.raw`J26|1a|1|0|Verify Rolle's theorem for $f(x)=e^x\sin x$ in $[0,2\pi]$.
J26|1b|1|1|Expand $f(x)=\sin x$ as a Taylor series about $x=\pi/3$.
J26|2a|1|2|If $u=\log(x^3+y^3+z^3-3xyz)$, prove that $(\partial_x+\partial_y+\partial_z)^2u=\frac{-9}{(x+y+z)^2}$.
J26|2b|1|3|A rectangular box open at the top has volume 32 cubic ft. Find its dimensions for least material.
J26|3a|2|0|Prove that $B(m,n)=\frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$, $m>0,n>0$.
J26|3b|2|0|Prove that $\int_0^{\pi/2}\sin^2\theta\cos^4\theta\,d\theta=\frac{\pi}{32}$.
J26|4a|2|1|Change the order of integration: $\int_0^{4a}\int_{x^2/4a}^{2\sqrt{ax}}dy\,dx$.
J26|4b|2|2|Find the area bounded by the parabolas $y^2=4ax$ and $x^2=4ay$.
J26|5a|3|0|Test the convergence of $1+\frac{x}{2}+\frac{x^2}{5}+\frac{x^3}{10}+\ldots+\frac{x^n}{n^2+1}+\ldots$
J26|5b|3|1|Find a Fourier series to represent $f(x)=x^2$ in $(0,2\pi)$.
J26|6a|3|1|Find the half range sine series for $f(x)=x(\pi-x)$ in $0<x<\pi$.
J26|6b|3|1|Expand $f(x)=x\sin x$, $0<x<2\pi$ as a Fourier series.
J26|7a|5|0|Reduce to normal form and find the rank: $\begin{bmatrix}1&2&3&0\\2&4&3&2\\3&2&1&3\\6&8&7&5\end{bmatrix}$
J26|7b|5|0|Solve by Gauss elimination: $3x+y+2z=3,\ 2x-3y-z=-3,\ x+2y+z=4$.
J26|8a|5|1|Verify Cayley-Hamilton theorem for $A=\begin{bmatrix}2&1&3\\5&3&3\\-1&0&-2\end{bmatrix}$ and hence find $A^{-1}$.
J26|8b|5|0|For what values of $\lambda$ do $x+y+z=1,\ x+2y+4z=\lambda,\ x+4y+10z=\lambda^2$ have a solution? Solve completely in each case.
D25|1a|1|0|Verify Rolle's theorem for $f(x)=x^4-1$ in $[-1,1]$.
D25|1b|1|2|If $u=\log(x^3+y^3+z^3-3xyz)$, show that $(\partial_x+\partial_y+\partial_z)^2u=\frac{-9}{(x+y+z)^2}$.
D25|2a|2|1|Change the order of integration in $\int_0^a\int_y^a f(x,y)\,dx\,dy$.
D25|2b|2|2|Find the area of the cardioid $r=a(1+\cos\theta)$.
D25|3a|3|0|Test the convergence of $\frac{1}{1\cdot2\cdot3}+\frac{2}{2\cdot3\cdot4}+\frac{3}{3\cdot4\cdot5}+\ldots$
D25|3b|3|1|Find the Fourier series for $f(x)=x^3$ in $(-\pi,\pi)$.
D25|4a|4|0|Check linear dependence in $R^4$: (i) (1,2,-3,1), (3,7,1,-2), (1,3,7,-4) (ii) (1,3,1,-2), (2,5,-1,3), (1,3,7,-2).
D25|4b|4|0|Find a basis and dimension of the subspace of $P(t)$ spanned by $t^3+t^2-3t+2$, $2t^3+t^2+t-4$, $4t^3+3t^2-5t+2$.
D25|5a|5|1|Find eigenvalues and eigenvectors of $\begin{bmatrix}8&-6&2\\-6&7&-4\\2&-4&3\end{bmatrix}$.
D25|5b|5|0|Find the rank of $\begin{bmatrix}2&1&3\\4&7&13\\4&-3&-1\end{bmatrix}$.
D25|6a|2|0|Prove that $\beta(m,n)=\beta(m+1,n)+\beta(m,n+1)$, $m,n>0$.
D25|6b|3|0|Test the convergence of $\frac{x}{1\cdot2}+\frac{x^2}{2\cdot3}+\frac{x^3}{3\cdot4}+\ldots$
D25|7a|5|0|Show that $x+y+z=6,\ x+2y+3z=14,\ x+4y+7z=30$ are consistent and solve them.
D25|7b|2|0|Evaluate $\int_0^1x^4(1-\sqrt{x})^5dx$.
D25|8a|1|1|Obtain Taylor's series of $f(x,y)=e^{xy}$ about $(1,1)$ up to third degree terms.
D25|8b|1|3|Discuss the maxima and minima of $x^3+y^3-3axy$.
J25|1a|1|3|Prove that the rectangular solid of maximum volume within a sphere is a cube.
J25|1b|1|2|If $u=\tan^{-1}\frac{x^3+y^3}{x-y}$, prove that $xu_x+yu_y=\sin 2u$.
J25|2a|2|2|Show that the surface area generated by revolving the loop of $x=t^2,\ y=t-t^3/3$ about the x-axis is $3\pi$.
J25|2b|2|1|Change the order of integration and evaluate $\int_0^\infty\int_x^\infty\frac{e^{-y}}{y}dy\,dx$.
J25|3a|3|1|Find the Fourier series for $f(x)=x+x^2$ in $(-\pi,\pi)$.
J25|3b|3|1|Find the half range sine series for $x(\pi-x)$ in $(0,\pi)$. Hence deduce $1-\frac{1}{3^3}+\frac{1}{5^3}-\ldots=\frac{\pi^3}{32}$.
J25|4a|4|1|$W_1,W_2$ are subspaces with $W_1\cap W_2=\{0\}$, $w_1\in W_1,w_2\in W_2$ non-zero. Prove $\{w_1,w_2\}$ is linearly independent.
J25|4b|4|1|Prove $W_1\cap W_2$ is a subspace of V. Give an example where $W_1\cup W_2$ is not a subspace.
J25|5a|5|1|Find eigenvalues and eigenvectors of $\begin{pmatrix}2&-2&2\\1&1&1\\1&3&-1\end{pmatrix}$.
J25|5b|5|1|Diagonalize the matrix $\begin{pmatrix}3&-1&1\\-1&5&-1\\1&-1&3\end{pmatrix}$.
J25|6a|5|0|Reduce to normal form and find the rank: $\begin{pmatrix}3&2&-1\\4&2&6\\7&4&5\end{pmatrix}$
J25|6b|1|1|Find the first 3 terms of the Maclaurin series for (i) $\sin^{-1}x$ (ii) $xe^{-x}$.
J25|7b|1|1|Find the Taylor series of $x^4+x-2$ centred at $a=1$.
J25|8a|2|1|Evaluate $\int_0^\infty\int_x^\infty\frac{e^{-y}}{y}dy\,dx$.
J25|8b|1|2|If $x^xy^yz^z=C$, show that $\frac{\partial^2z}{\partial x\partial y}=-(x\log ex)^{-1}$ at $x=y=z$.`;
      const UNITS = [
        ['Calculus-I', ['Mean Value Theorems', "Taylor's & Maclaurin's Series", 'Partial Differentiation', 'Maxima and Minima']],
        ['Calculus-II', ['Beta & Gamma Functions', 'Multiple Integrals & Change of Order', 'Area and Surface of Revolution']],
        ['Sequences and Series', ['Convergence of Series', 'Fourier Series']],
        ['Vector Space', ['Linear Dependence & Basis', 'Subspaces']],
        ['Matrices', ['Rank & Linear Equations', 'Eigen Values & Cayley-Hamilton']],
      ];
      const SESSION = { J26: 'June 2026', D25: 'December 2025', J25: 'June 2025' };
      const qs = RAW.split('\n').map((line, i) => {
        const [s, no, u, t, ...rest] = line.split('|');
        return { id: 'm1-' + i, s, unit: 'Unit 0' + u, topic: UNITS[u - 1][1][t], qNo: 'Q.' + no[0] + ' (' + no[1] + ')', marks: 7, text: rest.join('|') };
      });
      const pct = (n) => Math.round((n * 100) / qs.length);
      const units = UNITS.map(([title, names], i) => {
        const unit = 'Unit 0' + (i + 1);
        return {
          unit, title,
          weightage: pct(qs.filter((q) => q.unit === unit).length),
          topics: names.map((name) => {
            const m = qs.filter((q) => q.unit === unit && q.topic === name);
            const june = m.filter((q) => q.s[0] === 'J').length;
            return { name, priority: m.length >= 4 ? 'High' : 'Medium', weightage: pct(m.length), askedCount: m.length, janDecCount: m.length - june, mayJuneCount: june, section: m.map((q) => q.qNo).slice(0, 3).join(', ') };
          }),
        };
      });
      const papers = Object.keys(SESSION).map((k) => ({ session: SESSION[k], questions: qs.filter((q) => q.s === k) }));
      RGPV_SUBJECT_BANK['BT-102'] = { ...RGPV_SUBJECT_BANK['BT-102'], code: 'BT-102', units, papers };
    })();
    (function () {
      const RAW = String.raw`J26|1a|1|0|Explain the particle in a one-dimensional box and derive the energy eigen values and eigen functions.
J26|1b|1|0|Derive the time-independent Schrödinger equation.
J26|2a|1|1|Derive the relation between group velocity $V_g$ and phase velocity $V_p$ for matter waves.
J26|2b|2|0|Explain the principle of superposition and derive the conditions for constructive and destructive interference.
J26|3a|2|0|Describe the construction and working of a Michelson interferometer and mention its applications.
J26|3b|2|0|Describe Young's double slit experiment and derive the expression for fringe width.
J26|4a|3|0|State and explain Bloch's theorem.
J26|4b|3|1|Describe the construction, working principle and applications of a solar cell.
J26|5a|3|1|Define Fermi energy and Fermi level. Explain the Fermi level in intrinsic and extrinsic semiconductors.
J26|5b|4|0|Explain the construction, working and applications of the CO₂ laser.
J26|6a|4|0|Discuss the properties of laser beams: monochromaticity, coherence, directionality and brightness.
J26|6b|4|1|Derive the expression for acceptance angle and numerical aperture of an optical fiber.
J26|7a|5|0|State and explain Gauss's divergence theorem with its applications.
J26|7b|5|0|Calculate the electric field and electrostatic potential due to a continuous charge distribution.
J26|8a|5|1|Write short notes on any two: (a) Continuity equation (b) V-number (c) Kronig-Penney model (d) Grating equation.
D25|1a|1|0|Explain the wave nature of particles. Derive the time-independent Schrödinger equation for a particle in a 1-D potential box and write its wavefunction.
D25|1b|1|0|A particle of mass $9.11\times10^{-31}$ kg moves in a 1-D box of width 10 nm. Calculate its energy in the first three excited states.
D25|2a|2|0|Describe how Newton's ring experiment determines the refractive index of a liquid.
D25|2b|2|1|Explain the Rayleigh criterion. Discuss the resolving power of a plane transmission grating and relate resolving and dispersive power.
D25|3a|3|1|Explain Hall effect, derive the expression for Hall voltage and discuss its application.
D25|3b|3|0|Explain Fermi level for intrinsic and extrinsic semiconductors. Discuss density of states and Bloch's theorem.
D25|4a|4|0|Derive the relation between Einstein's A and B coefficients and explain population inversion.
D25|4b|4|0|Explain the construction and working of He-Ne laser with a suitable diagram.
D25|5a|5|1|Prove the Poynting theorem and explain the physical significance of each term.
D25|5b|5|1|Derive Maxwell's equations in vacuum.
D25|6a|1|1|Discuss the uncertainty principle. Derive the relation between group velocity and phase velocity for a free particle.
D25|6b|4|1|Core and cladding refractive indices of a fiber are 1.55 and 1.50. Calculate NA, acceptance angle, critical angle and acceptance cone.
D25|7a|4|1|Explain acceptance angle and acceptance cone of an optical fiber and derive expressions for them.
D25|7b|2|1|Discuss Fraunhofer diffraction at a single slit. Show the first subsidiary maximum is about 4.5% of the principal maximum.
D25|8a|2|0|Newton's rings are observed with 6000 Å light. The 10th dark ring has diameter 0.50 cm. Find the radius of curvature of the lens and film thickness.
D25|8b|2|0|Explain the Michelson interferometer and derive the expression for fringe shift due to mirror displacement.`;
      const UNITS = [
        ['Quantum Mechanics', ['Schrodinger Equation & Particle in a Box', 'Matter Waves & Uncertainty']],
        ['Wave Optics', ['Interference', 'Diffraction & Resolving Power']],
        ['Solids', ['Band Theory & Fermi Level', 'Hall Effect & Solar Cell']],
        ['Lasers & Optical Fiber', ['Lasers', 'Optical Fiber']],
        ['Electrostatics & Electromagnetism', ['Fields, Gauss Theorem & Short Notes', "Maxwell's Equations & Poynting Theorem"]],
      ];
      const SESSION = { J26: 'June 2026', D25: 'December 2025' };
      const qs = RAW.split('\n').map((line, i) => {
        const [s, no, u, t, ...rest] = line.split('|');
        return { id: 'ph-' + i, s, unit: 'Unit 0' + u, topic: UNITS[u - 1][1][t], qNo: 'Q.' + no[0] + ' (' + no[1] + ')', marks: 7, text: rest.join('|') };
      });
      const pct = (n) => Math.round((n * 100) / qs.length);
      const units = UNITS.map(([title, names], i) => {
        const unit = 'Unit 0' + (i + 1);
        return {
          unit, title,
          weightage: pct(qs.filter((q) => q.unit === unit).length),
          topics: names.map((name) => {
            const m = qs.filter((q) => q.unit === unit && q.topic === name);
            const june = m.filter((q) => q.s[0] === 'J').length;
            return { name, priority: m.length >= 4 ? 'High' : 'Medium', weightage: pct(m.length), askedCount: m.length, janDecCount: m.length - june, mayJuneCount: june, section: m.map((q) => q.qNo).slice(0, 3).join(', ') };
          }),
        };
      });
      const papers = Object.keys(SESSION).map((k) => ({ session: SESSION[k], questions: qs.filter((q) => q.s === k) }));
      RGPV_SUBJECT_BANK['BT-201'] = { ...RGPV_SUBJECT_BANK['BT-201'], code: 'BT-201', units, papers };
    })();
    (function () {
      const RAW = String.raw`J26|1a|1|1|What is an operating system? Discuss its major functions and how it manages files, processes and memory.
J26|1b|1|1|Explain the main features of MS-Word, MS-Excel and MS-PowerPoint and their importance in office automation.
J26|2a|1|0|Explain the role of computers in any four: E-Business, Bioinformatics, Healthcare, Remote Sensing & GIS, Meteorology, Multimedia and Animation.
J26|2b|3|0|Discuss the characteristics of OOP. How does it overcome the limitations of procedure oriented programming?
J26|3a|2|0|Define an algorithm and its characteristics. Draw a flowchart to find the largest of three numbers and discuss advantages of flowcharts.
J26|3b|2|1|What is an array in C++? Explain different types of functions in C++ with examples.
J26|4a|3|0|What is the scope resolution operator? Explain its applications. Distinguish between local and global variables.
J26|4b|3|1|Explain inheritance in C++ and its types with diagrams and examples.
J26|5a|3|1|Explain polymorphism in C++: function overloading, operator overloading and virtual functions.
J26|5b|4|0|Explain the objectives of computer networking and describe the ISO-OSI model with layer functions.
J26|6a|4|1|What is computer security? Explain the threats of viruses, worms, Trojans and malware.
J26|6b|4|1|Explain the role of a firewall. Discuss computer ethics and cyber laws.
J26|7a|5|0|Explain the role and responsibilities of a DBA and the concept of primary key with examples.
J26|7b|5|1|What is cloud computing? Explain the IaaS, PaaS and SaaS models.
J26|8a|1|0|Write short notes on any two: (a) Memory hierarchy (b) Friend function (c) WWW (d) Data dictionary
D25|1a|1|0|Define computer and explain its classification.
D25|1b|1|0|Describe CPU organization including registers, bus architecture and instruction set.
D25|2a|1|0|Explain memory and storage systems along with I/O devices.
D25|2b|1|1|Discuss system software and application software with examples.
D25|3a|1|1|Explain operating systems and its main functions.
D25|3b|1|1|Discuss file, process and memory management in operating systems.
D25|4a|2|0|Explain algorithms, flowcharts and program design.
D25|4b|2|1|Discuss programming paradigms and characteristics of OOP.
D25|5a|2|1|Compare procedure oriented programming with object oriented programming.
D25|5b|2|1|Explain basic structure of a C++ program and its tokens.
D25|6a|2|1|Explain arrays and functions in C++.
D25|6b|3|0|Discuss constructors, destructors and scope resolution operator.
D25|7a|4|0|Explain ISO-OSI model and functions of its layers.
D25|7b|4|0|Discuss TCP/IP model, internetworking devices and Internet applications.
D25|8a|5|0|Explain DBMS and its advantages over file system.
D25|8b|5|1|Discuss cloud computing models, types and advantages.`;
      const UNITS = [
        ['Computer Fundamentals & OS', ['Computer Basics & Applications', 'Operating System & Software']],
        ['Algorithms & Programming', ['Algorithms, Flowcharts & Paradigms', 'C++ Basics, Arrays & Functions']],
        ['Object Oriented Programming', ['OOP Concepts & Scope', 'Inheritance & Polymorphism']],
        ['Networking & Security', ['OSI, TCP/IP & Internet', 'Security & Cyber Laws']],
        ['DBMS & Cloud Computing', ['Database Management', 'Cloud Computing']],
      ];
      const SESSION = { J26: 'June 2026', D25: 'December 2025' };
      const qs = RAW.split('\n').map((line, i) => {
        const [s, no, u, t, ...rest] = line.split('|');
        return { id: 'cs-' + i, s, unit: 'Unit 0' + u, topic: UNITS[u - 1][1][t], qNo: 'Q.' + no[0] + ' (' + no[1] + ')', marks: 7, text: rest.join('|') };
      });
      const pct = (n) => Math.round((n * 100) / qs.length);
      const units = UNITS.map(([title, names], i) => {
        const unit = 'Unit 0' + (i + 1);
        return {
          unit, title,
          weightage: pct(qs.filter((q) => q.unit === unit).length),
          topics: names.map((name) => {
            const m = qs.filter((q) => q.unit === unit && q.topic === name);
            const june = m.filter((q) => q.s[0] === 'J').length;
            return { name, priority: m.length >= 4 ? 'High' : 'Medium', weightage: pct(m.length), askedCount: m.length, janDecCount: m.length - june, mayJuneCount: june, section: m.map((q) => q.qNo).slice(0, 3).join(', ') };
          }),
        };
      });
      const papers = Object.keys(SESSION).map((k) => ({ session: SESSION[k], questions: qs.filter((q) => q.s === k) }));
      RGPV_SUBJECT_BANK['BT-205'] = { ...RGPV_SUBJECT_BANK['BT-205'], code: 'BT-205', units, papers };
    })();
    (function () {
      const RAW = String.raw`J26|1a|1|0|Explain the Iron–Carbon equilibrium diagram in detail. Discuss all phases, invariant reactions and critical temperatures.
J26|1b|1|0|Describe the composition, classification and properties of cast irons.
J26|2a|1|1|Derive Hooke's law and explain the concept of modulus of elasticity.
J26|2b|2|0|Explain various methods of temperature measurement.
J26|3a|2|0|Explain the construction, working principle, least count and applications of Vernier callipers.
J26|3b|2|1|Explain the constructional features and working principle of a centre lathe.
J26|4a|3|1|Explain the classification of hydraulic turbines. Compare impulse and reaction turbines.
J26|4b|3|1|Explain the working principle, construction and applications of pumps.
J26|5a|3|0|Derive Bernoulli's equation for incompressible fluid flow from first principles. Discuss the assumptions.
J26|5b|4|0|Explain a thermodynamic system. Classify open, closed and isolated systems with engineering examples.
J26|6a|4|0|State and explain the Zeroth law of thermodynamics and its significance.
J26|6b|4|1|Classify boilers based on construction, circulation, pressure and application.
J26|7a|4|1|Explain the construction and working principle of a steam engine.
J26|7b|5|0|Discuss the working of a two-stroke diesel engine and compare it with a two-stroke petrol engine.
J26|8a|5|1|Write short notes on any two: (i) Compressors (ii) Alloy steels (iii) Sine-bar (iv) Natural and artificial draught.
D25|1a|1|0|Define alloy steel. Explain the effect of alloying elements on steel properties.
D25|1b|1|0|Describe important phases and critical points in the Iron-Carbon diagram with a sketch.
D25|2a|2|1|Define lathe. Explain the main parts of a lathe machine with a neat sketch.
D25|2b|2|0|List the types of temperature measuring instruments and explain the optical pyrometer.
D25|3a|3|0|Derive Bernoulli's equation for incompressible fluids and discuss its physical significance.
D25|3b|3|1|Explain the construction and working principle of a reciprocating pump.
D25|4a|4|1|Define draught. Explain natural draught and its working.
D25|4b|4|0|Explain (i) Clausius statement (ii) Kelvin-Planck statement of the second law of thermodynamics.
D25|5a|5|0|Explain the Diesel cycle with P-V and T-S diagrams and derive its efficiency.
D25|5b|5|0|Explain the working of a four-stroke petrol engine with a neat sketch.
D25|6a|1|1|Describe tensile testing and explain the stress-strain diagram of ductile materials.
D25|6b|5|1|Define compressor. Explain the working principle of a reciprocating air compressor.
D25|7a|4|1|Define boiler. Explain the classification of boilers and explain any one of them.
D25|7b|3|0|Explain (i) homogeneous and heterogeneous fluids (ii) Newton's law of viscosity.
D25|8a|2|0|Explain the construction and working principle of a dial gauge with applications.
D25|8b|1|1|Define modulus of elasticity. Explain Young's, bulk and shear modulus.`;
      const UNITS = [
        ['Materials & Properties', ['Iron-Carbon Diagram & Alloys', 'Mechanical Properties']],
        ['Manufacturing & Measurement', ['Measuring Instruments', 'Lathe']],
        ['Fluid Mechanics', ['Fluid Properties & Bernoulli', 'Turbines & Pumps']],
        ['Thermodynamics & Boilers', ['Laws of Thermodynamics', 'Boilers, Steam & Draught']],
        ['IC Engines & Compressors', ['IC Engines & Cycles', 'Compressors & Short Notes']],
      ];
      const SESSION = { J26: 'June 2026', D25: 'December 2025' };
      const qs = RAW.split('\n').map((line, i) => {
        const [s, no, u, t, ...rest] = line.split('|');
        return { id: 'me-' + i, s, unit: 'Unit 0' + u, topic: UNITS[u - 1][1][t], qNo: 'Q.' + no[0] + ' (' + no[1] + ')', marks: 7, text: rest.join('|') };
      });
      const pct = (n) => Math.round((n * 100) / qs.length);
      const units = UNITS.map(([title, names], i) => {
        const unit = 'Unit 0' + (i + 1);
        return {
          unit, title,
          weightage: pct(qs.filter((q) => q.unit === unit).length),
          topics: names.map((name) => {
            const m = qs.filter((q) => q.unit === unit && q.topic === name);
            const june = m.filter((q) => q.s[0] === 'J').length;
            return { name, priority: m.length >= 4 ? 'High' : 'Medium', weightage: pct(m.length), askedCount: m.length, janDecCount: m.length - june, mayJuneCount: june, section: m.map((q) => q.qNo).slice(0, 3).join(', ') };
          }),
        };
      });
      const papers = Object.keys(SESSION).map((k) => ({ session: SESSION[k], questions: qs.filter((q) => q.s === k) }));
      RGPV_SUBJECT_BANK['BT-203'] = { ...RGPV_SUBJECT_BANK['BT-203'], code: 'BT-203', units, papers };
    })();
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
