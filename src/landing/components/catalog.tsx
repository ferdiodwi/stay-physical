import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import { genres, message, tapes, type Genre, type Tape } from "../content/site";

export type Selection = { genre?: Genre; product?: Tape; search?: boolean };
export type OpenCatalog = (selection: Selection) => void;

function Price({ tape }: { tape: Tape }) {
  return <span className="price">
    {tape.sold ? "Laku" : tape.price ? `Rp${tape.price.toLocaleString("id-ID")}` : "Tanya harga"}
  </span>;
}

export function Product({ tape, open, large = false }: {
  tape: Tape; open: OpenCatalog; large?: boolean;
}) {
  return (
    <button className="product" onClick={() => open({ product: tape })}>
      <span className="photo">
        <Image src={`/assets/${tape.image}.webp`} fill alt=""
          sizes={large ? "(min-width: 800px) 52vw, 92vw" : "(min-width: 900px) 24vw, 46vw"} />
      </span>
      <span className="info">
        <strong>{tape.artist}</strong>
        <span>{tape.album}</span>
        <span className="mono">{tape.genres[0]} · {tape.condition}</span>
        <Price tape={tape} />
      </span>
    </button>
  );
}

export function Catalog({ initial, dismiss }: { initial: Selection; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [product, setProduct] = useState(initial.product);
  const [genre, setGenre] = useState(initial.genre);
  const [query, setQuery] = useState("");
  const results = tapes.filter(tape =>
    (!genre || tape.genres.includes(genre)) &&
    [tape.artist, tape.album, ...tape.genres].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    if (initial.search) search.current?.focus();
    return () => node.close();
  }, [initial]);

  function changeView(next?: Tape) {
    setProduct(next);
    requestAnimationFrame(() => {
      dialog.current?.scrollTo(0, 0);
      (next ? back : search).current?.focus({ preventScroll: true });
    });
  }

  return (
    <dialog className="catalog" ref={dialog} aria-labelledby="catalog-title"
      onCancel={dismiss}
      onClick={event => {
        if (event.target === dialog.current) dismiss();
      }}>
      <div className="catalog-body">
        <div className="between">
          {product
            ? <button ref={back} className="line-link" onClick={() => changeView()}><ArrowLeft /> Collection</button>
            : <h2 id="catalog-title">Collection</h2>}
          <button className="icon-button" aria-label="Tutup katalog" onClick={dismiss}><X /></button>
        </div>
        {product ? (
          <div className="detail">
            <div className="photo">
              <Image fill src={`/assets/${product.image}.webp`} alt={`Kaset ${product.album}`} sizes="(min-width: 800px) 420px, 88vw" />
            </div>
            <div>
              <p>{product.artist}</p>
              <h2 id="catalog-title">{product.album}</h2>
              <p className="mono">{product.genres.join(" / ")}<br />{product.condition}</p>
              <Price tape={product} />
              <p>{product.sold ? "Kaset ini sudah terjual. Tanyakan judul serupa lewat DM." : "Konfirmasi stok dan harga terbaru lewat DM."}</p>
              <a className="cta" href={message} target="_blank" rel="noreferrer">Message on Instagram <ArrowUpRight /></a>
              <a className="line-link" href={`https://www.instagram.com/p/${product.post}/`} target="_blank" rel="noreferrer">Lihat unggahan asli</a>
            </div>
          </div>
        ) : (
          <>
            <label className="search-field">
              <Search />
              <input ref={search} type="search" aria-label="Cari artis, album, atau genre"
                placeholder="Cari artis, album, atau genre" value={query}
                onChange={event => setQuery(event.target.value)} />
            </label>
            <div className="filters">
              {[undefined, ...genres].map(item =>
                <button key={item ?? "all"} aria-pressed={genre === item}
                  onClick={() => setGenre(item)}>{item ?? "Semua"}</button>
              )}
            </div>
            {results.length ? (
              <div className="products">
                {results.map(tape => <Product key={tape.post} tape={tape} open={({product}) => changeView(product)} />)}
              </div>
            ) : (
              <div className="empty" role="status">
                <p>Belum ada kaset yang cocok. Coba kata lain atau tanyakan judulnya lewat DM.</p>
                <button className="line-link" onClick={() => {setQuery(""); setGenre(undefined);}}>Lihat semua kaset</button>
                <a className="line-link" href={message} target="_blank" rel="noreferrer">Message on Instagram <ArrowUpRight /></a>
              </div>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
