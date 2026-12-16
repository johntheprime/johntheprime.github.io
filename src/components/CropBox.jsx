import { useRef } from "react";
import { moveCrop, resizeCropFromHandle } from "../lib/image";

const HANDLES = ["nw", "ne", "sw", "se"];

/**
 * Draggable crop selection over a source image. Coordinates are normalized,
 * so the box stays correct at any display size.
 */
export default function CropBox({
  crop,
  onChange,
  aspect = null,
  imageWidth,
  imageHeight,
  label,
  hintId,
}) {
  const frameRef = useRef(null);
  const dragRef = useRef(null);

  const toPoint = (event) => {
    const rect = frameRef.current.getBoundingClientRect();

    return {
      x: rect.width ? (event.clientX - rect.left) / rect.width : 0,
      y: rect.height ? (event.clientY - rect.top) / rect.height : 0,
    };
  };

  const startDrag = (event, drag) => {
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = { ...drag, start: toPoint(event), origin: crop };
    frameRef.current?.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;

    const point = toPoint(event);

    if (drag.mode === "move") {
      onChange(
        moveCrop(
          drag.origin,
          point.x - drag.start.x,
          point.y - drag.start.y,
        ),
      );
      return;
    }

    onChange(
      resizeCropFromHandle(drag.origin, drag.handle, point, {
        aspect,
        imageWidth,
        imageHeight,
      }),
    );
  };

  const endDrag = (event) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (frameRef.current?.hasPointerCapture?.(event.pointerId)) {
      frameRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    const deltas = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const delta = deltas[event.key];
    if (!delta) return;

    event.preventDefault();
    const step = 0.01;

    if (event.shiftKey) {
      onChange(
        resizeCropFromHandle(
          crop,
          "se",
          {
            x: crop.x + crop.w + delta[0] * step,
            y: crop.y + crop.h + delta[1] * step,
          },
          { aspect, imageWidth, imageHeight },
        ),
      );
      return;
    }

    onChange(moveCrop(crop, delta[0] * step, delta[1] * step));
  };

  return (
    <div
      className="crop-frame"
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        className="crop-box"
        style={{
          left: `${crop.x * 100}%`,
          top: `${crop.y * 100}%`,
          width: `${crop.w * 100}%`,
          height: `${crop.h * 100}%`,
        }}
        role="group"
        tabIndex={0}
        aria-label={label}
        aria-describedby={hintId}
        onPointerDown={(event) => startDrag(event, { mode: "move" })}
        onKeyDown={handleKeyDown}
      >
        {HANDLES.map((handle) => (
          <span
            key={handle}
            className={`crop-box__handle crop-box__handle--${handle}`}
            aria-hidden="true"
            onPointerDown={(event) =>
              startDrag(event, { mode: "resize", handle })
            }
          />
        ))}
      </div>
    </div>
  );
}
