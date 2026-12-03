export const introMotionQuery = '(prefers-reduced-motion: reduce)';

// Keep the visit for client-side routing only. A full reload creates a new document.
let visitedInDocument = false;

export function hasSeenArchiveIntro() {
  return visitedInDocument;
}

export function markArchiveIntroSeen() {
  visitedInDocument = true;
}
