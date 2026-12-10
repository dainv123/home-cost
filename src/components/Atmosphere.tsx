import { Astrolabe } from "./Astrolabe";
import { Starfield } from "./Starfield";

export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <Starfield />
      <div className="atmosphere-glow" />
      <div className="atmosphere-astro">
        <Astrolabe />
      </div>
    </div>
  );
}
