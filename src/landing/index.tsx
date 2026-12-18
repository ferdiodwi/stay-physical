"use client";

import { useRef, useState, type ComponentType } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight, Menu, Minus, Plus, Search, X } from "lucide-react";
import { instagram, location, message, navigation, questions, site, steps, tapes } from "./content/site";
import { Catalog, Product, type OpenCatalog, type Selection } from "./components/catalog";
import { Cover, Filmstrip } from "./components/photos";
import { usePageMotion } from "./gsap/use-page-motion";
import { blockRenderKey, revealUp, sortedBlocks, twoDigitStep, type SectionComponentProps } from "./lib/helpers";
import "./styles.css";

type Props = SectionComponentProps & { open: OpenCatalog };

function Header({ open }: { open: OpenCatalog }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="masthead"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}
      onKeyDown={event => {
        if (expanded && event.key === "Escape") {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}>
      <div className="wrap">
        <a href="#home" className="brand" onClick={() => setExpanded(false)}>
          <Image src="/assets/logo.jpg" alt="" width={56} height={56} unoptimized />
          <span>Stay Physical<small>Record Store</small></span>
        </a>
        <button ref={toggle} className="menu-toggle" aria-expanded={expanded} aria-controls="nav"
          onClick={() => setExpanded(!expanded)}>{expanded ? <X /> : <Menu />} Menu</button>
        <nav id="nav" aria-label="Navigasi utama" className={expanded ? "expanded" : ""}>
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setExpanded(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Cari kaset"
            onClick={() => {setExpanded(false); open({ search: true });}}><Search /></button>
          <button className="cta" onClick={() => open({})}>Browse Collection <ArrowUpRight /></button>
        </div>
      </div>
    </header>
  );
}

function Hero({ block }: Props) {
  const [first, second] = block.title!.split(". ");
  return (
    <>
      <div className="intro">
        <div className="mono place">
          <svg viewBox="0 0 38 24" width="35" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="1" y="1" width="36" height="22" rx="2" />
            <rect x="6" y="6" width="26" height="8" rx="4" />
            <circle cx="10" cy="10" r="2" fill="currentColor" />
            <circle cx="28" cy="10" r="2" fill="currentColor" />
            <path d="M7 23l2-5h20l2 5M15 10h8" />
          </svg>
          {location}
        </div>
        <h1>{first}.<br />{second}</h1>
        <p lang="en">Physical music for people who love the sound, the stories, and the ritual.</p>
        <div className="actions">
          <a href="#collection" className="cta">Explore Collection <ArrowRight /></a>
          <a href="#about" className="line-link">About Us</a>
        </div>
      </div>
      <Cover />
    </>
  );
}

function Arrivals({ block, open }: Props) {
  return (
    <>
      <div className="between">
        <h2>{block.title}</h2>
        <button className="line-link" onClick={() => open({})}>View All Collection <ArrowUpRight /></button>
      </div>
      <div className="products">
        {tapes.slice(0, 4).map((tape, i) => (
          <div key={tape.post} {...revealUp(i * 0.07)}><Product tape={tape} open={open} /></div>
        ))}
      </div>
    </>
  );
}

function About({ block }: Props) {
  return (
    <>
      <div className="photo" {...revealUp()}>
        <Image src="/assets/studio.webp" fill alt="Pemutar pita di antara koleksi musik" sizes="(min-width: 760px) 50vw, 100vw" />
      </div>
      <div className="story">
        <p className="mono">Stay Physical Record Store</p>
        <h2>{block.title}</h2>
        <p>Di Jember, kami mengumpulkan kaset pita untuk mereka yang masih suka membaca lirik di lipatan sampul sambil mendengarkan satu album penuh.</p>
        <p>Kadang satu bunyi klik di ujung sisi A cukup untuk membawa kita kembali ke kamar lama. Balik kasetnya, lalu tekan play lagi.</p>
        <p className="mono">{location}</p>
      </div>
    </>
  );
}

function Featured({ block, open }: Props) {
  return (
    <>
      <div className="lead" {...revealUp()}><Product tape={tapes[4]} open={open} large /></div>
      <div className="picks">
        <h2>{block.title}</h2>
        {[tapes[3], tapes[5]].map(tape => <Product key={tape.post} tape={tape} open={open} />)}
        <button className="cta" onClick={() => open({})}>Explore Collection <ArrowUpRight /></button>
      </div>
    </>
  );
}

function Order({ block }: Props) {
  return (
    <>
      <h2>{block.title}</h2>
      <ol>
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span className="mono">{twoDigitStep(undefined, index)}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

function FAQ({ block }: Props) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <h2>{block.title}</h2>
      <div>
        {questions.map(([question, answer], index) => (
          <div className="question" key={question}>
            <h3><button aria-expanded={active === index} aria-controls={`answer-${index}`}
              onClick={() => setActive(active === index ? null : index)}>
              {question}{active === index ? <Minus /> : <Plus />}
            </button></h3>
            <div id={`answer-${index}`} aria-hidden={active !== index}><p>{answer}</p></div>
          </div>
        ))}
      </div>
    </>
  );
}

function Contact({ block }: Props) {
  return (
    <>
      <h2>{block.title}</h2>
      <div>
        <strong>{site.name}</strong><p>{location}</p>
        <a className="line-link" href={instagram} target="_blank" rel="noreferrer">@stay.physical_</a>
        <a className="cta" href={message} target="_blank" rel="noreferrer">Message on Instagram <ArrowUpRight /></a>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="between">
          <strong>Less Scroll, More Spin.</strong>
          <nav aria-label="Footer">
            {navigation.slice(1).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#home" className="icon-button" aria-label="Kembali ke atas"><ArrowUp /></a>
        </div>
        <div className="poster">Stay Physical</div>
        <div className="between mono">
          <span>© 2026 Stay Physical Record Store</span>
          <a href={instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
        </div>
      </div>
    </footer>
  );
}

const views: Record<string, ComponentType<Props>> = {
  home: Hero, collection: Arrivals, about: About, featured: Featured,
  genres: ({ block, open }) => <Filmstrip title={block.title!} open={open} />,
  gallery: ({ block }) => <Filmstrip title={block.title!} />,
  order: Order, faq: FAQ, contact: Contact,
};

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  usePageMotion(rootRef);
  const [selection, setSelection] = useState<Selection | null>(null);
  const pages = [...(site.pages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <>
      <Header open={setSelection} />
      <main ref={rootRef} id="main-content" tabIndex={-1} className="landing focus:outline-none">
        {pages.map((page, pIdx) =>
          [...(page.sections ?? [])]
            .filter(section => section.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((section, sIdx) => {
              const View = views[section.type];
              if (!View) return null;
              return (
                <section id={section.type} key={section.type}>
                  <div className="wrap">
                    {sortedBlocks(section.blocks).map((block, bIdx) => (
                      <View key={blockRenderKey(pIdx, sIdx, bIdx)} section={section} block={block} open={setSelection} />
                    ))}
                  </div>
                </section>
              );
            })
        )}
      </main>
      <Footer />
      {selection && <Catalog initial={selection} dismiss={() => setSelection(null)} />}
    </>
  );
}

export default Landing;
