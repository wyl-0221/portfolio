export function exhibitPose(source: HTMLElement) {
  const world = source.closest('.canvas-world');
  return {
    bounds: source.getBoundingClientRect(),
    width: source.offsetWidth,
    height: source.offsetHeight,
    scale: world ? new DOMMatrixReadOnly(getComputedStyle(world).transform).a : 1,
    angle: parseFloat(getComputedStyle(source).rotate) || 0,
  };
}
