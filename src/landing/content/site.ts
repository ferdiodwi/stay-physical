import type { LandingPayload } from "../lib/helpers";

export const instagram = "https://www.instagram.com/stay.physical_/";
export const message = "https://ig.me/m/stay.physical_";
export const location = "Jember, East Java, Indonesia";

export const genres = ["Rock", "Alternative", "Punk", "Metal", "Pop", "Indie"] as const;
export type Genre = (typeof genres)[number];

export type Tape = {
  artist: string;
  album: string;
  image: string;
  genres: Genre[];
  condition: string;
  post: string;
  sold?: boolean;
  price?: number;
};

// Snapshot of the store's public posts. Unsold listings still need a stock check by DM.
export const tapes: Tape[] = [
  {
    artist: "Dewa 19", album: "Cintailah Cinta", image: "dewa",
    genres: ["Rock", "Pop"], condition: "Bekas, sangat baik", sold: true, post: "Dg75ACwTq8q",
  },
  {
    artist: "Swami", album: "Swami", image: "swami",
    genres: ["Rock"], condition: "Bekas, cukup baik", sold: true, post: "Dg74pzET51c",
  },
  {
    artist: "Iwan Fals", album: "Tembang Cinta", image: "iwan",
    genres: ["Pop"], condition: "Bekas, sangat baik", sold: true, post: "Dg74fcpz1rE",
  },
  {
    artist: "Green Day", album: "International Superhits!", image: "green-day",
    genres: ["Punk", "Alternative"], condition: "Bekas, sangat baik", price: 60000, post: "DgXrZBZTH9n",
  },
  {
    artist: "Red Hot Chili Peppers", album: "By the Way", image: "by-the-way",
    genres: ["Alternative", "Rock"], condition: "Bekas, sangat baik", price: 60000, post: "DgXrGaqTTit",
  },
  {
    artist: "Red Hot Chili Peppers", album: "Greatest Hits", image: "greatest-hits",
    genres: ["Rock", "Alternative"], condition: "Bekas, sangat baik", price: 60000, post: "DgXq3xUzamb",
  },
];

export const slides = [
  ["mixtapes", "Kumpulan kaset pita di atas karpet bermotif"],
  ["deck", "Tombol dan panel pemutar kaset Watson"],
  ["shelf", "Deretan sampul kaset di rak koleksi"],
];

export const gallery = [
  ["listen", "Memilih kaset untuk pemutar portabel"],
  ["stereo", "Radio kaset Panasonic di dekat jendela"],
  ["collection", "Barisan koleksi kaset pita"],
  ["store", "Rak album dan poster di toko musik independen"],
  ["player", "Memasukkan kaset ke dalam tape deck"],
  ["tape", "Kaset kompilasi dengan label tulisan tangan"],
];

export const steps = [
  ["Find Your Tape", "Telusuri koleksi dan pilih album yang ingin kamu dengar."],
  ["Confirm Availability", "Kirim judul album atau foto kaset lewat DM untuk mengecek stok dan kondisi."],
  ["Arrange Your Order", "Sepakati harga, cara pembayaran, dan pengiriman dengan kami lewat DM."],
];

export const questions = [
  ["Bagaimana cara cek kondisi kaset?", "Buka detail album untuk melihat keterangan kondisi dari unggahan toko. Untuk detail suara, pita, atau sampul, tanyakan langsung lewat DM."],
  ["Apakah semua kaset di sini masih tersedia?", "Kaset yang sudah terjual ditandai “Laku”. Untuk judul lainnya, konfirmasikan stok terbaru lewat DM sebelum memesan."],
  ["Bagaimana cara memesan?", "Pilih kaset, lalu tekan “Message on Instagram”. Kirim nama artis dan judul album ke @stay.physical_ untuk melanjutkan pesanan."],
  ["Apa saja pilihan pengirimannya?", "Sebutkan kota dan kode pos tujuan lewat DM agar kami bisa membahas pilihan pengiriman dan ongkos kirim."],
  ["Bisa menawarkan koleksi kaset saya?", "Hubungi @stay.physical_ lewat DM untuk menanyakan apakah kami sedang menerima koleksi. Sertakan daftar judul dan foto kondisi kaset."],
];

export const navigation = [
  ["home", "Home"], ["collection", "Collection"], ["about", "About"],
  ["order", "How to Order"], ["contact", "Contact"],
];

const sections = [
  ["home", "Less Scroll. More Spin."],
  ["collection", "New Arrivals"],
  ["genres", "Find Your Sound"],
  ["about", "Music You Can Hold."],
  ["featured", "Selected for Your Rotation"],
  ["gallery", "Life Sounds Better on Tape."],
  ["order", "Find It. Play It. Keep It."],
  ["faq", "Good to Know"],
  ["contact", "Keep the Music Physical."],
];

export const site: LandingPayload = {
  name: "Stay Physical Record Store",
  slug: "stay-physical",
  category: "Record store",
  description: "Less Scroll, More Spin.",
  preview_image_url: "/assets/mixtapes.webp",
  pages: [{
    title: "Stay Physical", slug: "home", order: 0, is_home: true,
    sections: sections.map(([type, title], order) => ({
      type, order, blocks: [{ title }],
    })),
  }],
};
