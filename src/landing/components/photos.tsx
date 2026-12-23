"use client";
import { LandingLink } from "../lib/link";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { LandingImage as Image } from "../lib/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { OpenCatalog } from "./catalog";
function Arrows({ move, label, first, last }: {
    move: (direction: number) => void;
    label: string;
    first?: boolean;
    last?: boolean;
}) {
    const { copy: pageCopy } = useLandingContent();
    return (<div className="arrows">
      <button className="icon-button" aria-label={(ui.key_value + label + pageCopy.ui_sebelumnya)} disabled={first} onClick={() => move(-1)}><ArrowLeft /></button>
      <button className="icon-button" aria-label={(ui.key_value + label + pageCopy.ui_berikutnya)} disabled={last} onClick={() => move(1)}><ArrowRight /></button>
    </div>);
}
export function Cover() {
    const { slides, copy: pageCopy } = useLandingContent();
    const [active, setActive] = useState(0);
    const start = useRef(0);
    const move = (by: number) => setActive(i => (i + by + slides.length) % slides.length);
    return (<div className="cover photo" onTouchStart={e => { start.current = e.touches[0].clientX; }} onTouchEnd={e => {
            const delta = start.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 50)
                move(Math.sign(delta));
        }}>
      {slides.map(([image, description], index) => (<Image key={image} src={(ui.key_assets + image + ui.key_webp)} alt={description} fill sizes="(min-width: 760px) 51vw, 94vw" preload={index === 0} aria-hidden={active !== index}/>))}
      <div className="slide-controls">
        <span className="mono" aria-live={ui.key_polite}>{pageCopy.text_0}{active + 1}{pageCopy.text_0_2}{slides.length}</span>
        <Arrows move={move} label={pageCopy.label_foto}/>
      </div>
    </div>);
}
export function Filmstrip({ title, open }: {
    title: string;
    open?: OpenCatalog;
}) {
    const { gallery, genres, instagram, copy: pageCopy, copySlot } = useLandingContent();
    const track = useRef<HTMLDivElement>(null);
    const drag = useRef<{
        x: number;
        offset: number;
        moved: boolean;
    } | null>(null);
    const [edges, setEdges] = useState({ first: true, last: false });
    function move(direction: number) {
        const node = track.current!;
        node.scrollBy({ left: node.clientWidth * 0.72 * direction,
            behavior: matchMedia(ui.key_prefers_reduced_motion_reduce).matches ? ui.key_instant : ui.key_smooth });
    }
    return (<>
      <div className="between">
        <h2>{title}</h2>
        <Arrows move={move} label={open ? pageCopy.ui_genre : pageCopy.ui_galeri} {...edges}/>
      </div>
      <div className="track" ref={track} tabIndex={0} role="region" aria-label={title} onScroll={event => {
            const node = event.currentTarget;
            setEdges({ first: node.scrollLeft < 1, last: node.scrollLeft + node.clientWidth >= node.scrollWidth - 1 });
        }} onPointerDown={event => {
            drag.current = null;
            if (event.pointerType === ui.key_mouse && event.button === 0) {
                drag.current = { x: event.clientX, offset: event.currentTarget.scrollLeft, moved: false };
            }
        }} onPointerMove={event => {
            if (!drag.current || !event.buttons)
                return;
            const dx = drag.current.x - event.clientX;
            if (Math.abs(dx) > 4) {
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current.moved = true;
                event.currentTarget.scrollLeft = drag.current.offset + dx;
            }
        }} onClickCapture={event => {
            if (event.detail && drag.current?.moved)
                event.stopPropagation();
        }}>
        {open ? genres.map(genre => (<button key={genre} onClick={() => open({ genre })}>
            <span className="photo">
              <Image draggable={false} fill alt={pageCopy.label_value} src={(ui.key_assets + genre.toLowerCase() + ui.key_webp)} sizes="(min-width: 760px) 24vw, 65vw"/>
            </span>
            <span>{genre} <ArrowUpRight /></span>
          </button>)) : gallery.map(([image, description]) => (<div key={image} className="photo" data-reveal="up">
            <Image draggable={false} fill alt={description} src={(ui.key_assets + image + ui.key_webp)} sizes="(min-width: 760px) 44vw, 86vw"/>
          </div>))}
      </div>
      {!open && <LandingLink className="line-link" href={instagram} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_follow_stay_physical)}>{pageCopy.text_follow_stay_physical}<ArrowUpRight />
      </LandingLink>}
    </>);
}
