export type PaperEdge = 'print-trim' | 'torn-slip' | 'vellum-deckle' | 'study-curl' | 'folded-label' | 'draft-tear';

export function PaperMaterial({ edge, backing = false }: { edge: PaperEdge; backing?: boolean }) {
  return (
    <span className={backing ? 'paper-material paper-backing' : 'paper-material'} data-edge={edge} aria-hidden="true">
      <span className="paper-contact-shadow" />
      <span className="paper-surface">
        <span className="paper-grain" />
        <span className="paper-relief" />
      </span>
    </span>
  );
}
