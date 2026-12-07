/**
 * The two businesses' wordmarks, drawn as each draws its own (7 Dec 2026). The shapes are copied from their sources and
 * are not redrawn here: Institrace's join and node from lib/wordmark-join.ts in the institrace repo, Well Tendered's
 * brush tick and node from index.html in the welltendered repo. The names are real text; the drawings are decoration.
 */
export function InstitraceMark() {
  return (
    <p className="mark it" aria-label="Institrace">
      <span aria-hidden="true">Insti</span>
      <svg viewBox="0 0 31.5 30" aria-hidden="true">
        <path d="M1.1 28.91H15.1V0.91H25.1" />
        <circle cx="27.1" cy="0.91" r="4.4" />
      </svg>
      <span aria-hidden="true">Trace</span>
    </p>
  );
}

export function WellTenderedMark() {
  return (
    <p className="mark wt" aria-label="Well Tendered">
      <span aria-hidden="true">Well</span>
      <svg viewBox="0 0 34.5 30" aria-hidden="true">
        <path d="M0.4 19C-0.9 17 1.6 13.4 3.9 14.6Q8.4 17.6 11 21.2Q17.4 8.8 26.8-0.2C28.6-1.6 31.4 1.2 30 3.1Q19.6 13.6 13 28.8C12 31 8 31.1 6.9 28.6Q4.4 23.2 0.4 19Z" />
        <circle cx="28.8" cy="0.9" r="4.9" />
      </svg>
      <span aria-hidden="true">Tendered</span>
    </p>
  );
}
