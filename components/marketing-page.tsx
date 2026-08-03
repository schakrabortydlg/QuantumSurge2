import Link from "next/link";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type Props = { eyebrow: string; title: string; intro: string; cards: { title: string; body: string }[] };
export function MarketingPage({ eyebrow, title, intro, cards }: Props) { return <><SiteHeader/><main className="grid-glow min-h-[75vh]"><section className="page-wrap py-16 sm:py-24"><p className="eyebrow">{eyebrow}</p><h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{intro}</p><div className="mt-10 grid gap-4 md:grid-cols-3">{cards.map((card) => <article className="card" key={card.title}><h2 className="text-lg font-bold">{card.title}</h2><p className="mt-2 leading-6 text-slate-300">{card.body}</p></article>)}</div><Link href="/signup" className="button-primary mt-10">Build your flexible plan <span aria-hidden className="ml-2">→</span></Link></section></main><SiteFooter/></>; }
