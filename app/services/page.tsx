import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";

const services = [
  {
    no: "01",
    price: "$200",
    name: "Designer's choice arrangement",
    kind: "Vase or low piece",
    text: "A full arrangement composed by us from the best stems of the week. Tell us the room, the mood and your budget, and we choose the flowers, the shape and the vessel.",
    notes: ["Seasonal flowers, chosen by us", "Made to suit the space it will sit in", "Delivery or studio pickup"],
  },
  {
    no: "02",
    price: "$150",
    name: "Designer's choice bouquet",
    kind: "Hand-tied",
    text: "A hand-tied bouquet made from what looks best on the day. Share the person, the occasion and any colors to avoid, and we do the rest.",
    notes: ["Seasonal flowers, chosen by us", "Wrapped and ready to give", "Delivery or studio pickup"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="services-page">
        <p className="kicker">Services / 03</p>
        <h1>Leave it to <em>us.</em></h1>
        <p className="services-lead">Two pieces, chosen by us. You set the mood and the budget. Every piece is quoted individually, and we reply within two business days.</p>
        <div className="service-list">
          {services.map((s) => (
            <article className="service" key={s.no}>
              <span className="service-no">{s.no}</span>
              <div className="service-body">
                <p className="kicker">{s.kind}</p>
                <h2>{s.name}</h2>
                <p>{s.text}</p>
                <ul>{s.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
              <div className="service-side">
                <span>From</span>
                <b>{s.price}</b>
                <Link href="/enquire">Enquire about this <span>↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
