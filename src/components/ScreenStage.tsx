import type { ReactNode } from "react";

export function ScreenStage({
  screenKey,
  children,
}: {
  screenKey: string;
  children: ReactNode;
}) {
  return (
    <div key={screenKey} className="screen-stage" data-screen={screenKey}>
      {children}
    </div>
  );
}
