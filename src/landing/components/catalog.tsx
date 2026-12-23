"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { useEffect, useRef, useState } from "react";
import { LandingImage as Image } from "../lib/image";
import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import type { Genre, Tape } from "../lib/defaults";
export type Selection = {
    genre?: Genre;
    product?: Tape;
    search?: boolean;
};
export type OpenCatalog = (selection: Selection) => void;
function Price({ tape }: {
    tape: Tape;
}) {
    const { copy: pageCopy, dataSlot } = useLandingContent();
    return <span className="price" {...dataSlot(tape, fieldNames.price)}>
    {tape.sold ? pageCopy.ui_laku : tape.price != null ? (pageCopy.ui_rp + tape.price.toLocaleString(ui.key_id_id) + ui.key_value) : pageCopy.ui_tanya_harga}
  </span>;
}
export function Product({ tape, open, large = false }: {
    tape: Tape;
    open: OpenCatalog;
    large?: boolean;
}) {
    const { genres, copy: pageCopy, dataSlot } = useLandingContent();
    return (<button className="product" onClick={() => open({ product: tape })}>
      <span className="photo">
        <Image src={(ui.key_assets + tape.image + ui.key_webp)} fill alt={pageCopy.label_value} sizes={large ? ui.key_min_width_800px_52vw_92vw : ui.key_min_width_900px_24vw_46vw}/>
      </span>
      <span className="info">
        <strong {...dataSlot(tape, fieldNames.artist)}>{tape.artist}</strong>
        <span {...dataSlot(tape, fieldNames.album)}>{tape.album}</span>
        <span className="mono" {...dataSlot(tape, fieldNames.condition)}>{tape.genres[0]}{pageCopy.text_value}{tape.condition}</span>
        <Price tape={tape}/>
      </span>
    </button>);
}
export function Catalog({ initial, dismiss }: {
    initial: Selection;
    dismiss: () => void;
}) {
    const { genres, message, tapes, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    const dialog = useRef<HTMLDialogElement>(null);
    const search = useRef<HTMLInputElement>(null);
    const back = useRef<HTMLButtonElement>(null);
    const [productKey, setProductKey] = useState(initial.product?.image);
    const product = tapes.find(tape => tape.image === productKey);
    const [genre, setGenre] = useState(initial.genre);
    const [query, setQuery] = useState<string>(ui.key_value);
    const results = tapes.filter(tape => (!genre || tape.genres.includes(genre)) &&
        [tape.artist, tape.album, ...tape.genres].join(ui.key_value_2).toLowerCase().includes(query.trim().toLowerCase()));
    useEffect(() => {
        const node = dialog.current!;
        node.showModal();
        if (initial.search)
            search.current?.focus();
        return () => node.close();
    }, [initial]);
    function changeView(next?: Tape) {
        setProductKey(next?.image);
        requestAnimationFrame(() => {
            dialog.current?.scrollTo(0, 0);
            (next ? back : search).current?.focus({ preventScroll: true });
        });
    }
    return (<dialog className="catalog" ref={dialog} aria-labelledby={ui.key_catalog_title} onCancel={dismiss} onClick={event => {
            if (event.target === dialog.current)
                dismiss();
        }}>
      <div className="catalog-body">
        <div className="between">
          {product
            ? <button ref={back} className="line-link" onClick={() => changeView()} {...copySlot(copyFields.text_collection)}><ArrowLeft />{pageCopy.text_collection}</button>
            : <h2 id="catalog-title" {...copySlot(copyFields.text_collection_2)}>{pageCopy.text_collection_2}</h2>}
          <button className="icon-button" aria-label={pageCopy.label_tutup_katalog} onClick={dismiss}><X /></button>
        </div>
        {product ? (<div className="detail">
            <div className="photo">
              <Image fill src={(ui.key_assets + product.image + ui.key_webp)} alt={(pageCopy.ui_kaset + product.album + ui.key_value)} sizes="(min-width: 800px) 420px, 88vw"/>
            </div>
            <div>
              <p {...dataSlot(product, fieldNames.artist)}>{product.artist}</p>
              <h2 id="catalog-title" {...dataSlot(product, fieldNames.album)}>{product.album}</h2>
              <p className="mono" {...dataSlot(product, fieldNames.condition)}>{product.genres.join(ui.key_value_3)}<br />{product.condition}</p>
              <Price tape={product}/>
              <p>{product.sold ? pageCopy.ui_kaset_ini_sudah_terjual_tanyakan_judul_serupa : pageCopy.ui_konfirmasi_stok_dan_harga_terbaru_lewat_dm}</p>
              <LandingLink className="cta" href={message} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_message_on_instagram)}>{pageCopy.text_message_on_instagram}<ArrowUpRight /></LandingLink>
              <LandingLink className="line-link" href={(ui.key_https_www_instagram_com_p + product.post + ui.key_value_4)} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_lihat_unggahan_asli)}>{pageCopy.text_lihat_unggahan_asli}</LandingLink>
            </div>
          </div>) : (<>
            <label className="search-field">
              <Search />
              <input ref={search} type="search" aria-label={pageCopy.label_cari_artis_album_atau_genre} placeholder={pageCopy.label_cari_artis_album_atau_genre} value={query} onChange={event => setQuery(event.target.value)}/>
            </label>
            <div className="filters">
              {[undefined, ...genres].map(item => <button key={item ?? ui.key_all} aria-pressed={genre === item} onClick={() => setGenre(item)}>{item ?? pageCopy.ui_semua}</button>)}
            </div>
            {results.length ? (<div className="products">
                {results.map(tape => <Product key={tape.post} tape={tape} open={({ product }) => changeView(product)}/>)}
              </div>) : (<div className="empty" role="status">
                <p {...copySlot(copyFields.text_belum_ada_kaset_yang_cocok_coba_kata_lain_ata)}>{pageCopy.text_belum_ada_kaset_yang_cocok_coba_kata_lain_ata}</p>
                <button className="line-link" onClick={() => { setQuery(ui.key_value); setGenre(undefined); }} {...copySlot(copyFields.text_lihat_semua_kaset)}>{pageCopy.text_lihat_semua_kaset}</button>
                <LandingLink className="line-link" href={message} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_message_on_instagram)}>{pageCopy.text_message_on_instagram}<ArrowUpRight /></LandingLink>
              </div>)}
          </>)}
      </div>
    </dialog>);
}
