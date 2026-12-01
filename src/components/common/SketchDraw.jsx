import { useId } from 'react';
import sketchUrl from '../../assets/images/sketch-lines.png';
import { SKETCH_DRAW_SECONDS, SKETCH_SIZE, SKETCH_STROKES } from '../../data/sketchStrokes.js';

const ALT = 'Fashion sketch of a model in a flowing wrap gown';

/**
 * Your sketch, shown either as a plain image (animated = false)
 * or "drawn on" by a pen that reveals the original linework stroke by stroke.
 * The image itself is never redrawn, so it always matches the artwork you supplied.
 */
export default function SketchDraw({ animated = false, className = '' }) {
  const maskId = `sketch-mask-${useId().replace(/:/g, '')}`;
  const { width, height } = SKETCH_SIZE;

  if (!animated) {
    return <img className={`sketch-art ${className}`.trim()} src={sketchUrl} width={width} height={height} alt={ALT} draggable="false" />;
  }

  return (
    <svg
      className={`sketch-art sketch-art-drawing ${className}`.trim()}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ALT}
      style={{ '--draw-end': `${SKETCH_DRAW_SECONDS}s` }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          {SKETCH_STROKES.map((stroke, index) => (
            <path
              key={index}
              className="sketch-pen"
              d={stroke.d}
              pathLength="1"
              style={{ '--delay': `${stroke.delay}s`, '--dur': `${stroke.dur}s` }}
            />
          ))}
          {/* Safety net: once the pen is done, reveal any hairline the strokes missed. */}
          <rect className="sketch-pen-finish" x="0" y="0" width={width} height={height} fill="#fff" />
        </mask>
      </defs>
      <image href={sketchUrl} width={width} height={height} mask={`url(#${maskId})`} />
    </svg>
  );
}
