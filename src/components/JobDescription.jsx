/**
 * Renders a plain-text job description typed in Admin:
 * - a blank line starts a new paragraph;
 * - lines starting with "- " or "* " become a bullet list, even straight after
 *   a heading line such as "What you'll do:".
 * Text is rendered as text (no HTML), so it is always safe.
 */
const BULLET = /^[-*•]\s+/;

/** Splits a block into runs: { type: 'p', lines } or { type: 'ul', lines }. */
function runs(block) {
  const out = [];
  for (const line of block.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const type = BULLET.test(line) ? 'ul' : 'p';
    const last = out[out.length - 1];
    if (last && last.type === type) last.lines.push(line);
    else out.push({ type, lines: [line] });
  }
  return out;
}

export default function JobDescription({ text, className = '' }) {
  const blocks = text.split(/\n\s*\n/).map(runs).flat();
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {blocks.map((run, i) =>
        run.type === 'ul' ? (
          <ul key={i} className="list-disc space-y-1 pl-6">
            {run.lines.map((l, j) => (
              <li key={j}>{l.replace(BULLET, '')}</li>
            ))}
          </ul>
        ) : (
          <p key={i} className="whitespace-pre-line">
            {run.lines.join('\n')}
          </p>
        ),
      )}
    </div>
  );
}
