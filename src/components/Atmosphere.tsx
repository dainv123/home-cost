export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <img
        className="atmosphere-photo"
        src="/media/hero-dusk-corridor.jpg"
        alt=""
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
      />
      <div className="atmosphere-scrim" />
      <div className="atmosphere-grain" />
    </div>
  );
}
