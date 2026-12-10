import { t } from "../copy/vi";

function hostLabel(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function SourceCite({ href }: { href: string }) {
  return (
    <p className="source-cite">
      <span className="meta-chip">{t("result.source")}</span>{" "}
      <a href={href} target="_blank" rel="noopener noreferrer">
        {hostLabel(href)} ↗
      </a>
      <span className="source-cite-url muted">
        {" "}
        ·{" "}
        <a href={href} target="_blank" rel="noopener noreferrer">
          {href}
        </a>
      </span>
    </p>
  );
}
