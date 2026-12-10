export function FlagNotice({
  title,
  body,
  cta,
  tone = "flag",
}: {
  title: string;
  body: string;
  cta?: string;
  tone?: "flag" | "warn" | "note";
}) {
  return (
    <aside className={`flag flag-${tone}`} data-tone={tone}>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
      {cta ? <p className="flag-cta">{cta}</p> : null}
    </aside>
  );
}
