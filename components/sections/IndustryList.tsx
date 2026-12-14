import Link from "next/link";
import { Photo, scene } from "../Photo";
import { INDUSTRY_PAGES } from "@/lib/content";
export function IndustryList({ full = false }: { full?: boolean }) {
  return (
    <section className="blockspace">
      <div className="container-x pair industry">
        <div>
          {!full && (
            <h2 className="ruled">From site measure to final payment</h2>
          )}
          <Photo name="workshop" />
          <p className="mt-4">
            Explore how different teams handle a change in scope, a delayed
            delivery or a booking that needs a second look.
          </p>
        </div>
        <div>
          {INDUSTRY_PAGES.map((i) => (
            <Link key={i.slug} prefetch={false} href={"/industries/" + i.slug}>
              {full && <Photo name={scene(i.slug)} />}
              <div>
                <strong>{i.name}</strong>
                {full && <p>{i.headline}</p>}
              </div>
              <span aria-hidden>↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
