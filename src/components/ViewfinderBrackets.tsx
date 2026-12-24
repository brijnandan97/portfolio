/**
 * Decorative viewfinder brackets at each corner of its nearest positioned
 * parent. Hidden by default, animate inward and fade in when any ancestor
 * `.glass-card` or `.group` is hovered.
 */
export default function ViewfinderBrackets() {
  return (
    <span className="vfb" aria-hidden>
      <span className="vfb__corner vfb__corner--tl" />
      <span className="vfb__corner vfb__corner--tr" />
      <span className="vfb__corner vfb__corner--bl" />
      <span className="vfb__corner vfb__corner--br" />
    </span>
  );
}
