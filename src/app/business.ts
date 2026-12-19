import type { Lang } from '../i18n/locale';

type Localized = Record<Lang, string>;

/**
 * Ketentuan pemesanan yang tampil di halaman produk.
 *
 * TODO(Zidane): isi nilai asli setelah proses bisnis disepakati.
 * Selama nilainya `null`, situs menampilkan teks netral ("tanyakan via WhatsApp")
 * sehingga tidak ada angka karangan yang tampil ke pembeli.
 *
 * Contoh pengisian:
 *   moq: { en: '1 piece (retail) / 20 pieces per model (wholesale)', id: '1 unit (eceran) / 20 unit per model (grosir)' },
 *   leadTime: { en: '4–6 weeks after deposit', id: '4–6 minggu setelah DP' },
 *   price: { en: 'From USD 450, FOB Semarang', id: 'Mulai Rp7.000.000, belum termasuk ongkir' },
 */
export const ORDER_TERMS: {
  moq: Localized | null;
  leadTime: Localized | null;
  price: Localized | null;
} = {
  moq: null,
  leadTime: null,
  price: null,
};

export const ORDER_LABELS = {
  moq: { en: 'Minimum order', id: 'Minimum pesanan' },
  leadTime: { en: 'Lead time', id: 'Waktu produksi' },
  price: { en: 'Price', id: 'Harga' },
} satisfies Record<keyof typeof ORDER_TERMS, Localized>;

export const ORDER_FALLBACK: Record<keyof typeof ORDER_TERMS, Localized> = {
  moq: { en: 'Retail and wholesale welcome, ask us', id: 'Eceran dan grosir, tanyakan kami' },
  leadTime: { en: 'Depends on size and quantity, ask us', id: 'Tergantung ukuran dan jumlah, tanyakan kami' },
  price: { en: 'Quoted per order on WhatsApp', id: 'Penawaran per pesanan via WhatsApp' },
};

export function orderSpecs(lang: Lang) {
  return (Object.keys(ORDER_TERMS) as (keyof typeof ORDER_TERMS)[]).map((key) => ({
    label: ORDER_LABELS[key][lang],
    value: (ORDER_TERMS[key] ?? ORDER_FALLBACK[key])[lang],
  }));
}
