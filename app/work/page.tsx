import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";
const studies = [
  ["01", "/IMG_9534.jpg"],
  ["02", "/IMG_9536.jpg"],
  ["03", "/IMG_0642.jpg"],
  ["04", "/IMG_2057.jpg"],
  ["05", "/IMG_2058.jpg"],
  ["06", "/IMG_2059.jpg"],
];
export default function WorkPage() {
  return <main><SiteHeader /><section className="page-mast work-mast"><p className="kicker">Selected work / 2025—26</p><h1>A study in<br /><em>living color.</em></h1><p>Compositions shaped by season, place, and the particular energy of the room.</p></section><section className="study-list">{studies.map((study,index)=><article className={`study study-${index+1}`} key={study[0]}><div className="study-number">0{index+1}</div><img src={study[1]} alt={`${study[0]} floral study`} /><div className="study-copy"><h2>{study[0]}</h2><p>{study[1]}</p></div></article>)}</section><section className="page-cta"><p>Have a feeling in mind?</p><Link href="/enquire">Let&apos;s make it bloom <span>↗</span></Link></section><SiteFooter /></main>;
}
