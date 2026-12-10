import { usePointerParallax } from "../hooks/usePointerParallax";
import { Astrolabe } from "./Astrolabe";
import { Starfield } from "./Starfield";

export function Atmosphere() {
  const offset = usePointerParallax(14);

  return (
    <div className="atmosphere" aria-hidden="true">
      <Starfield />
      <div
        className="atmosphere-glow"
        style={{
          transform: `translate(${offset.x * 0.4}px, ${offset.y * 0.4}px)`,
        }}
      />
      <div
        className="atmosphere-astro"
        style={{
          transform: `translate3d(${offset.x}px, calc(-46% + ${offset.y}px), 0)`,
        }}
      >
        <Astrolabe />
      </div>
    </div>
  );
}
