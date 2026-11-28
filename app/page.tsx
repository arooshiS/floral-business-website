import Link from "next/link";
import { SiteFooter, SiteHeader } from "./site-chrome";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="home-stage">
        <p className="kicker home-kicker">Floral design · Northern Virginia</p>
        <div className="home-title" aria-label="Setare Studio">
          <span>S<b className="kern-et">E</b><b className="kern-ta">T</b></span><span>ARE</span><i>Studio</i>
        </div>
        <img className="home-logo" src="/setare-logo.png" alt="Setare Studio logo" />
        <Link className="orbit-link" href="/work"><span>Enter the studio</span><b>↗</b></Link>
        <span className="edition">Setare Studies · No. 01</span>
      </section>
      <SiteFooter />
    </main>
  );
}
