import type { ReactNode } from "react";
export function PageHero({
  eyebrow,
  title,
  intro,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="inside blockspace">
      <div className={"container-x " + (visual ? "pair" : "")}>
        <div>
          <strong>{eyebrow}</strong>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
        {visual}
      </div>
    </section>
  );
}
