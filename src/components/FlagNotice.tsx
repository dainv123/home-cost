export function FlagNotice({
  title,
  body,
  tone = "flag",
}: {
  title: string;
  body: string;
  tone?: "flag" | "warn" | "note";
}) {
  return (
    <aside className={`flag flag-${tone}`} data-tone={tone}>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </aside>
  );
}
