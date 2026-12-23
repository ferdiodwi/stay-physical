"use client";
import { LandingLink } from "./lib/link";
import { fieldNames } from "./lib/field-names";
import { copyFields } from "./lib/copy-fields";
import { useLandingContent } from "./lib/content";
import { ui } from "./lib/ui";
import { readField } from "./lib/content";
import { useRef, useState, type ComponentType } from "react";
import { LandingImage as Image } from "./lib/image";
import { ArrowRight, ArrowUp, ArrowUpRight, Menu, Minus, Plus, X } from "lucide-react";
import { TapeSides } from "./components/tape-sides";
import { Cover, Filmstrip } from "./components/photos";
import { useLandingMotion } from "./lib/motion";
import { blockRenderKey, revealUp, sortedBlocks, twoDigitStep, type SectionComponentProps } from "./lib/helpers";
import "./styles.css";
type Props = SectionComponentProps;

function Header() {
    const { instagram, navigation, copy: pageCopy, copySlot } = useLandingContent();
    const [expanded, setExpanded] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    return (<header className="masthead" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget))
                setExpanded(false);
        }} onKeyDown={event => {
            if (expanded && event.key === ui.key_escape) {
                setExpanded(false);
                toggle.current?.focus();
            }
        }}>
      <div className="wrap">
        <LandingLink href="#home" className="brand" onClick={() => setExpanded(false)}>
          <Image src={ui.key_assets_logo_jpg} alt={pageCopy.label_value} width={56} height={56} unoptimized/>
          <span {...copySlot(copyFields.text_stay_physical)}>{pageCopy.text_stay_physical}<small {...copySlot(copyFields.text_record_store)}>{pageCopy.text_record_store}</small></span>
        </LandingLink>
        <button ref={toggle} className="menu-toggle" data-cms-ignore aria-expanded={expanded} aria-controls={ui.key_nav} onClick={() => setExpanded(!expanded)}>{expanded ? <X /> : <Menu />}{pageCopy.text_menu}</button>
        <nav id="nav" aria-label={pageCopy.label_navigasi_utama} className={expanded ? ui.key_expanded : ui.key_value}>
          {navigation.map(([id, label]) => (<LandingLink key={id} href={(ui.key_value_5 + id + ui.key_value)} onClick={() => setExpanded(false)}>{label}</LandingLink>))}
          <LandingLink className="mobile-instagram" href={instagram} target="_blank" rel="noreferrer" onClick={() => setExpanded(false)}>
            {pageCopy.text_visit_instagram}<ArrowUpRight size={18} />
          </LandingLink>
        </nav>
        <div className="nav-actions">
          <LandingLink className="cta" href={instagram} target="_blank" rel="noreferrer"
            onClick={() => setExpanded(false)} {...copySlot(copyFields.text_visit_instagram)}>
            {pageCopy.text_visit_instagram}<ArrowUpRight />
          </LandingLink>
        </div>
      </div>
    </header>);
}
function Hero({ block }: Props) {
    const { location, copy: pageCopy, copySlot } = useLandingContent();
    const [first, second] = readField(block, ui.key_title)!.split(ui.key_value_6);
    return (<>
      <div className="intro">
        <div className="mono place">
          <svg viewBox="0 0 38 24" width="35" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x={ui.key_1} y={ui.key_1} width="36" height="22" rx={ui.key_2}/>
            <rect x={ui.key_6} y={ui.key_6} width="26" height="8" rx={ui.key_4}/>
            <circle cx={ui.key_10} cy={ui.key_10} r={ui.key_2} fill="currentColor"/>
            <circle cx={ui.key_28} cy={ui.key_10} r={ui.key_2} fill="currentColor"/>
            <path d="M7 23l2-5h20l2 5M15 10h8"/>
          </svg>
          {location}
        </div>
        <h1>
          <span>{first + pageCopy.text_value_2}</span>
          <span>{second}</span>
        </h1>
        <p lang={ui.key_en} {...copySlot(copyFields.text_physical_music_for_people_who_love_the_sound_)}>{pageCopy.text_physical_music_for_people_who_love_the_sound_}</p>
        <div className="actions">
          <LandingLink href="#culture" className="cta" {...copySlot(copyFields.text_discover)}>{pageCopy.text_discover}<ArrowRight /></LandingLink>
          <LandingLink href="#about" className="line-link" {...copySlot(copyFields.text_about_us)}>{pageCopy.text_about_us}</LandingLink>
        </div>
      </div>
      <Cover />
    </>);
}
function Culture({ block }: Props) {
  const { rituals, dataSlot } = useLandingContent();
  return (
    <>
      <h2 {...dataSlot(block, ui.key_title)}>{readField(block, ui.key_title)}</h2>
      <div className="rituals">
        {rituals.map((item, index) => (
          <figure key={item.image} {...revealUp(index * 0.06)}>
            <div className="photo">
              <Image src={ui.key_assets + item.image + ui.key_webp} fill alt={item.alt}
                sizes="(min-width: 760px) 36vw, 90vw" />
            </div>
            <figcaption>
              <span className="mono">{twoDigitStep(undefined, index)}</span>
              <h3 {...dataSlot(item, ui.key_title)}>{readField(item, ui.key_title)}</h3>
              <p {...dataSlot(item, ui.key_text)}>{item.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

function About({ block }: Props) {
    const { location, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    return (<>
      <div className="photo" {...revealUp()}>
        <Image src={ui.key_assets_studio_webp} fill alt={pageCopy.label_pemutar_pita_di_antara_koleksi_musik} sizes="(min-width: 760px) 50vw, 100vw"/>
      </div>
      <div className="story">
        <p className="mono" {...copySlot(copyFields.text_stay_physical_record_store)}>{pageCopy.text_stay_physical_record_store}</p>
        <h2 {...dataSlot(block, ui.key_title)}>{readField(block, ui.key_title)}</h2>
        <p {...copySlot(copyFields.text_di_jember_kami_mengumpulkan_kaset_pita_untuk_)}>{pageCopy.text_di_jember_kami_mengumpulkan_kaset_pita_untuk_}</p>
        <p {...copySlot(copyFields.text_kadang_satu_bunyi_klik_di_ujung_sisi_a_cukup_)}>{pageCopy.text_kadang_satu_bunyi_klik_di_ujung_sisi_a_cukup_}</p>
        <p className="mono">{location}</p>
      </div>
    </>);
}
function Order({ block }: Props) {
    const { steps, instagram, copy, copySlot, dataSlot } = useLandingContent();
    return (<>
      <div className="between">
        <h2 {...dataSlot(block, ui.key_title)}>{readField(block, ui.key_title)}</h2>
        <LandingLink className="line-link" href={instagram} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_latest)}>
          {copy.text_latest}<ArrowUpRight />
        </LandingLink>
      </div>
      <ol>
        {steps.map(([title, description], index) => (<li key={title}>
            <span className="mono">{twoDigitStep(undefined, index)}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>))}
      </ol>
    </>);
}
function FAQ({ block }: Props) {
    const { questions, dataSlot } = useLandingContent();
    const [active, setActive] = useState<number | null>(null);
    return (<>
      <h2 {...dataSlot(block, ui.key_title)}>{readField(block, ui.key_title)}</h2>
      <div>
        {questions.map(([question, answer], index) => (<div className="question" key={question}>
            <h3><button aria-expanded={active === index} aria-controls={(ui.key_answer + index + ui.key_value)} onClick={() => setActive(active === index ? null : index)}>
              {question}{active === index ? <Minus /> : <Plus />}
            </button></h3>
            <div id={(ui.key_answer + index + ui.key_value)} aria-hidden={active !== index}><p>{answer}</p></div>
          </div>))}
      </div>
    </>);
}
function Contact({ block }: Props) {
    const { instagram, location, message, site, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    return (<>
      <h2 {...dataSlot(block, ui.key_title)}>{readField(block, ui.key_title)}</h2>
      <div>
        <strong {...dataSlot(site, fieldNames.name)}>{site.name}</strong><p>{location}</p>
        <LandingLink className="line-link" href={instagram} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_stay_physical_2)}>{pageCopy.text_stay_physical_2}</LandingLink>
        <LandingLink className="cta" href={message} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_message_on_instagram)}>{pageCopy.text_message_on_instagram}<ArrowUpRight /></LandingLink>
      </div>
    </>);
}
function Footer() {
    const { instagram, navigation, copy: pageCopy, copySlot } = useLandingContent();
    return (<footer>
      <div className="wrap">
        <div className="between">
          <strong {...copySlot(copyFields.text_less_scroll_more_spin)}>{pageCopy.text_less_scroll_more_spin}</strong>
          <nav aria-label={pageCopy.label_footer}>
            {navigation.slice(1).map(([id, label]) => <LandingLink key={id} href={(ui.key_value_5 + id + ui.key_value)}>{label}</LandingLink>)}
            <LandingLink href="#faq" {...copySlot(copyFields.text_faq)}>{pageCopy.text_faq}</LandingLink>
          </nav>
          <LandingLink href="#home" className="icon-button" aria-label={pageCopy.label_kembali_ke_atas}><ArrowUp /></LandingLink>
        </div>
        <div className="poster" {...copySlot(copyFields.text_stay_physical)}>{pageCopy.text_stay_physical}</div>
        <div className="between mono">
          <span {...copySlot(copyFields.text_2026_stay_physical_record_store)}>{pageCopy.text_2026_stay_physical_record_store}</span>
          <LandingLink href={instagram} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_instagram)}>{pageCopy.text_instagram}<ArrowUpRight /></LandingLink>
        </div>
      </div>
    </footer>);
}
const views: Record<string, ComponentType<Props>> = {
    home: Hero, culture: Culture, about: About, sides: TapeSides,
    genres: ({ block }) => <Filmstrip title={readField(block, ui.key_title)!} showGenres />,
    gallery: ({ block }) => <Filmstrip title={readField(block, ui.key_title)!}/>,
    order: Order, faq: FAQ, contact: Contact,
};
export function LandingView() {
    const { site } = useLandingContent();
    const rootRef = useRef<HTMLDivElement>(null);
    useLandingMotion(rootRef);
    const pages = [...(site.pages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return (<><SkipLink />
      <Header />
      <div ref={rootRef} id="main-content" tabIndex={-1} className="landing focus:outline-none">
        {pages.map((page, pIdx) => [...(page.sections ?? [])]
            .filter(section => section.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((section, sIdx) => {
            const View = views[section.type];
            if (!View)
                return null;
            return (<section id={section.type} key={section.type}>
                  <div className="wrap">
                    {sortedBlocks(section.blocks).map((block, bIdx) => (
                      <View key={blockRenderKey(pIdx, sIdx, bIdx)} section={section} block={block} />
                    ))}
                  </div>
                </section>);
        }))}
      </div>
      <Footer />
    </>);
}
export default LandingView;
function SkipLink() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    return <LandingLink href="#main-content" className="skip-link" {...copySlot(copyFields.label_skip_link)}>{pageCopy.label_skip_link}</LandingLink>;
}
