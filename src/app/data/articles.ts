import type { Lang } from '../../i18n/locale';
import type { PhotoName } from '../components/WorkshopPhoto';

/**
 * Articles for search engines (SEO) and AI answer engines (GEO).
 *
 * Writing rules that help both:
 * - `summary` answers the reader's question in two or three plain sentences: search snippets and
 *   AI assistants quote this first.
 * - `points` are short, factual takeaways shown as a list near the top.
 * - `body` is simple HTML with <h2>/<h3> headings phrased like the questions people search for.
 * - `faq` becomes FAQPage structured data and a visible FAQ block.
 * - Only state facts the workshop can stand behind. No invented numbers, prices or lead times.
 *
 * To add an article: copy one entry, give it a new `slug`, write both languages, and set `published`.
 * The page, sitemap entry and structured data are generated at build time.
 */
export interface ArticleCopy {
  title: string;
  description: string;
  summary: string;
  points: string[];
  body: string;
  faq: { q: string; a: string }[];
}

export interface Article {
  slug: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  updated?: string;
  photo: PhotoName;
  /** Product category the article leads to, for the call to action. */
  category?: string;
  readMinutes: number;
  copy: Record<Lang, ArticleCopy>;
}

export const ARTICLES: Article[] = [
  {
    slug: 'reclaimed-teak-furniture-guide',
    published: '2026-12-18',
    photo: 'oldwood-pile',
    category: 'cabinet',
    readMinutes: 5,
    copy: {
      en: {
        title: 'Reclaimed teak furniture: what it is and why it lasts',
        description: 'What reclaimed teak is, where it comes from in Java, how it differs from new teak, and what to ask a workshop before you order reclaimed teak furniture.',
        summary: 'Reclaimed teak is teak timber recovered from old houses and buildings, then cleaned, re-sawn and made into new furniture. Because the boards have already dried and settled over many years, they tend to stay stable, and each piece keeps the colour and marks of its past use.',
        points: [
          'Reclaimed teak comes from old structures, not newly felled trees.',
          'Old boards are already seasoned, so they are less likely to move after the piece is made.',
          'Nail holes, colour changes and worn edges are normal and part of the look.',
          'Good joinery (mortise and tenon) and a natural oil finish matter as much as the timber.',
        ],
        body: `
<h2>What is reclaimed teak?</h2>
<p>Reclaimed teak is teak wood taken from buildings that are being dismantled: old Javanese houses, warehouses and other structures. Instead of being burned or left to rot, the beams, boards and panels are sorted, de-nailed, re-sawn and used again for furniture.</p>
<p>At our workshop in Kudus, Central Java, we sort these boards ourselves and keep only the ones that are sound enough to work.</p>

<h2>Why does reclaimed teak last so long?</h2>
<p>Teak is naturally rich in oils, which help it resist moisture and insects. Old teak has also had decades to dry and settle. Wood that has finished moving is less likely to crack or warp after it becomes a table or a cabinet.</p>
<p>The timber is only half of it. A piece lasts when it is built with strong joints. We cut traditional mortise and tenon joints, assemble the frames by hand and sand every surface before finishing.</p>

<h2>How is reclaimed teak different from new teak?</h2>
<ul>
<li><strong>Look:</strong> reclaimed teak shows its history: old nail holes, darker patches, saw marks and softened edges. New teak is more even in colour.</li>
<li><strong>Stability:</strong> reclaimed boards are already seasoned. New teak has to be dried carefully before use.</li>
<li><strong>Story:</strong> every reclaimed board is different, so no two pieces are exactly alike.</li>
</ul>
<p>We also work with premium selected teak when a buyer prefers a cleaner, more uniform look.</p>

<h2>What should I ask before ordering reclaimed teak furniture?</h2>
<ol>
<li>Where does the timber come from, and can the workshop show photos of the raw boards?</li>
<li>What joinery is used? Look for mortise and tenon rather than only screws and glue.</li>
<li>What finish is applied, and how should it be maintained?</li>
<li>Can the piece be made to your own size or drawing?</li>
<li>Will the workshop send photos during production, before the finish is applied?</li>
</ol>

<h2>How do I care for reclaimed teak furniture?</h2>
<p>Dust it with a soft dry cloth, wipe spills quickly and keep it away from direct heat sources. A piece with an oil finish can be refreshed with a thin coat of furniture oil when the surface starts to look dry.</p>
`,
        faq: [
          { q: 'Is reclaimed teak real teak?', a: 'Yes. It is solid teak wood recovered from old buildings and re-sawn into new boards for furniture.' },
          { q: 'Can reclaimed teak furniture be made to a custom size?', a: 'Yes. Home Pandawa makes sideboards, cabinets, tables and chairs to your size or drawing in its workshop in Kudus, Indonesia.' },
          { q: 'Will my piece look exactly like the photo?', a: 'Not exactly. Reclaimed boards vary in colour and marks, so every piece is slightly different. The workshop can send photos during production.' },
        ],
      },
      id: {
        title: 'Furnitur jati daur ulang: apa itu dan kenapa awet',
        description: 'Penjelasan jati daur ulang (reclaimed teak): asalnya dari rumah tua di Jawa, bedanya dengan jati baru, dan hal yang perlu ditanyakan sebelum memesan furnitur jati.',
        summary: 'Jati daur ulang adalah kayu jati dari rumah dan bangunan tua yang dibongkar, lalu dibersihkan, dibelah ulang, dan dibuat menjadi furnitur baru. Karena papannya sudah kering dan stabil selama bertahun-tahun, furnitur dari jati daur ulang cenderung tidak mudah berubah bentuk, dan setiap produk membawa warna serta jejak pemakaian sebelumnya.',
        points: [
          'Jati daur ulang berasal dari bangunan tua, bukan dari pohon yang baru ditebang.',
          'Papan lama sudah kering alami, sehingga lebih kecil kemungkinan melengkung setelah jadi.',
          'Bekas paku, perbedaan warna dan sudut yang aus adalah hal wajar dan bagian dari karakternya.',
          'Sambungan purus dan finishing minyak alami sama pentingnya dengan kayunya.',
        ],
        body: `
<h2>Apa itu jati daur ulang?</h2>
<p>Jati daur ulang adalah kayu jati yang diambil dari bangunan yang dibongkar: rumah Jawa lama, gudang dan bangunan lain. Balok, papan dan panelnya dipilah, dicabut pakunya, dibelah ulang, lalu dipakai lagi untuk furnitur.</p>
<p>Di workshop kami di Kudus, Jawa Tengah, kami memilah papan-papan ini sendiri dan hanya memakai yang masih kuat untuk dikerjakan.</p>

<h2>Kenapa jati daur ulang awet?</h2>
<p>Jati secara alami mengandung minyak yang membantu menahan kelembapan dan serangga. Jati lama juga sudah puluhan tahun mengering. Kayu yang sudah selesai "bergerak" lebih kecil kemungkinannya retak atau melengkung setelah menjadi meja atau lemari.</p>
<p>Kayu hanya separuh dari cerita. Furnitur awet kalau sambungannya kuat. Kami membuat sambungan purus (mortise and tenon), merakit rangka dengan tangan dan mengamplas setiap permukaan sebelum finishing.</p>

<h2>Apa bedanya dengan jati baru?</h2>
<ul>
<li><strong>Tampilan:</strong> jati daur ulang memperlihatkan sejarahnya: bekas paku, bagian yang lebih gelap, bekas gergaji dan sudut yang melembut. Jati baru warnanya lebih rata.</li>
<li><strong>Kestabilan:</strong> papan daur ulang sudah kering alami. Jati baru harus dikeringkan dengan hati-hati sebelum dipakai.</li>
<li><strong>Cerita:</strong> setiap papan berbeda, jadi tidak ada dua produk yang persis sama.</li>
</ul>
<p>Kami juga memakai jati pilihan premium bila pembeli menginginkan tampilan yang lebih bersih dan seragam.</p>

<h2>Apa yang perlu ditanyakan sebelum memesan?</h2>
<ol>
<li>Dari mana asal kayunya, dan apakah workshop bisa menunjukkan foto papan mentahnya?</li>
<li>Sambungan apa yang dipakai? Pilih sambungan purus, bukan hanya sekrup dan lem.</li>
<li>Finishing apa yang dipakai, dan bagaimana cara merawatnya?</li>
<li>Apakah bisa dibuat sesuai ukuran atau gambar Anda sendiri?</li>
<li>Apakah workshop mengirim foto selama produksi, sebelum finishing?</li>
</ol>

<h2>Bagaimana merawat furnitur jati daur ulang?</h2>
<p>Bersihkan debu dengan kain kering yang lembut, segera lap tumpahan dan jauhkan dari sumber panas langsung. Furnitur dengan finishing minyak bisa disegarkan dengan lapisan tipis minyak furnitur saat permukaannya mulai terlihat kering.</p>
`,
        faq: [
          { q: 'Apakah jati daur ulang itu jati asli?', a: 'Ya. Jati daur ulang adalah kayu jati solid dari bangunan lama yang dibelah ulang menjadi papan baru untuk furnitur.' },
          { q: 'Apakah furnitur jati daur ulang bisa dibuat custom?', a: 'Bisa. Home Pandawa membuat bufet, lemari, meja dan kursi sesuai ukuran atau gambar Anda di workshop kami di Kudus.' },
          { q: 'Apakah hasilnya akan persis seperti foto?', a: 'Tidak persis. Warna dan jejak pada papan daur ulang berbeda-beda, jadi setiap produk sedikit berbeda. Kami bisa mengirim foto selama produksi.' },
        ],
      },
    },
  },
  {
    slug: 'order-custom-furniture-from-indonesia',
    published: '2026-12-18',
    photo: 'process-warehouse',
    readMinutes: 4,
    copy: {
      en: {
        title: 'How to order custom furniture from an Indonesian workshop',
        description: 'A step-by-step guide for shops, hotels and homeowners abroad: what to send, how quotation and payment work, production photos, packing and container shipping from Kudus.',
        summary: 'Ordering custom furniture from Indonesia takes four steps: share your design, agree on a quotation and pay a down payment, follow production through photos, then pay the balance before the furniture is packed and loaded into a container. A clear drawing with dimensions is the fastest way to get an accurate quote.',
        points: [
          'Start with a drawing, a reference photo or just the dimensions you need.',
          'A down payment confirms the order and reserves production time.',
          'You get photos during production and can ask to see the piece before finishing.',
          'Furniture is wrapped and loaded into the container at the workshop in Kudus.',
        ],
        body: `
<h2>Step 1: Share your design</h2>
<p>Send what you have on WhatsApp or by email: a technical drawing, a sketch, a photo of a piece you like, or simply the width, depth and height you need. Tell us where the piece will be used (home, hotel, shop, outdoor) and roughly how many pieces you need.</p>
<p>We then advise on the timber (reclaimed or selected teak), the finish and the construction.</p>

<h2>Step 2: Quotation and down payment</h2>
<p>Once the design is clear, we send a quotation. When you agree to it, a down payment confirms your order and secures its place in our production schedule.</p>

<h2>Step 3: Production with photo updates</h2>
<p>Local craftsmen cut the joints, assemble the frames and sand each surface by hand. We send you photos while the furniture is being made, and you can ask to see it before we apply the finish, so changes are still possible.</p>

<h2>Step 4: Packing and shipping</h2>
<p>After the balance is paid, each piece is wrapped in our warehouse in Kudus and loaded into the container on site. We have shipped to the United States, the United Kingdom, Spain, the Netherlands, Belgium, Taiwan, Mauritius and India.</p>
<p>Tell us your destination early so we can discuss the shipping arrangement that suits you.</p>

<h2>What makes a good furniture brief?</h2>
<ul>
<li>Overall dimensions, and any limits such as a doorway or a wall niche.</li>
<li>Reference photos of the style, colour and finish you like.</li>
<li>Quantity per design.</li>
<li>Delivery country and city.</li>
<li>Whether you need samples or a first trial order.</li>
</ul>
`,
        faq: [
          { q: 'Can I order furniture made to my own drawing?', a: 'Yes. Home Pandawa makes furniture to your drawings, photos or dimensions in its workshop in Kudus, Central Java.' },
          { q: 'Do you ship furniture abroad?', a: 'Yes. Home Pandawa packs and loads containers in Kudus and has shipped to the U.S., U.K., Spain, the Netherlands, Belgium, Taiwan, Mauritius and India.' },
          { q: 'How do I get a quotation?', a: 'Send your drawing or reference photos with the dimensions and quantity on WhatsApp or by email, and the workshop replies with a quotation.' },
        ],
      },
      id: {
        title: 'Cara memesan furnitur custom dari workshop di Indonesia',
        description: 'Panduan langkah demi langkah untuk toko, hotel dan pemilik rumah: apa yang perlu dikirim, cara penawaran dan pembayaran, foto produksi, pengemasan dan pengiriman dari Kudus.',
        summary: 'Memesan furnitur custom dari workshop kami ada empat langkah: kirim desain, sepakati penawaran dan bayar uang muka, pantau produksi lewat foto, lalu lunasi sebelum furnitur dikemas dan dikirim. Gambar dengan ukuran yang jelas adalah cara tercepat untuk mendapat penawaran yang akurat.',
        points: [
          'Mulai dengan gambar, foto referensi, atau cukup ukuran yang Anda butuhkan.',
          'Uang muka mengonfirmasi pesanan dan mengamankan jadwal produksi.',
          'Anda menerima foto selama produksi dan bisa melihat produk sebelum finishing.',
          'Furnitur dikemas dan dimuat di workshop kami di Kudus.',
        ],
        body: `
<h2>Langkah 1: Kirim desain Anda</h2>
<p>Kirim apa yang Anda punya lewat WhatsApp atau email: gambar teknis, sketsa, foto produk yang Anda suka, atau cukup ukuran lebar, dalam dan tinggi yang dibutuhkan. Ceritakan juga di mana furnitur akan dipakai (rumah, hotel, toko, luar ruangan) dan kira-kira berapa jumlahnya.</p>
<p>Kami lalu memberi saran soal kayu (jati daur ulang atau jati pilihan), finishing dan konstruksinya.</p>

<h2>Langkah 2: Penawaran dan uang muka</h2>
<p>Setelah desainnya jelas, kami mengirim penawaran harga. Jika Anda setuju, uang muka mengonfirmasi pesanan dan mengamankan tempatnya di jadwal produksi kami.</p>

<h2>Langkah 3: Produksi dengan kiriman foto</h2>
<p>Pengrajin lokal membuat sambungan, merakit rangka dan mengamplas setiap permukaan dengan tangan. Kami mengirim foto selama proses pembuatan, dan Anda bisa meminta melihatnya sebelum finishing, sehingga perubahan masih bisa dilakukan.</p>

<h2>Langkah 4: Pengemasan dan pengiriman</h2>
<p>Setelah pelunasan, setiap produk dikemas di gudang kami di Kudus. Untuk ekspor, furnitur dimuat langsung ke kontainer di lokasi. Kami sudah mengirim ke Amerika Serikat, Inggris, Spanyol, Belanda, Belgia, Taiwan, Mauritius dan India.</p>
<p>Sampaikan kota tujuan sejak awal supaya kami bisa membahas cara pengiriman yang paling cocok.</p>

<h2>Apa saja yang perlu ada di brief furnitur?</h2>
<ul>
<li>Ukuran keseluruhan, dan batasan seperti lebar pintu atau ceruk dinding.</li>
<li>Foto referensi gaya, warna dan finishing yang Anda suka.</li>
<li>Jumlah per desain.</li>
<li>Kota dan negara tujuan.</li>
<li>Apakah Anda butuh sampel atau pesanan percobaan dulu.</li>
</ul>
`,
        faq: [
          { q: 'Apakah bisa pesan furnitur sesuai gambar sendiri?', a: 'Bisa. Home Pandawa membuat furnitur sesuai gambar, foto atau ukuran Anda di workshop kami di Kudus, Jawa Tengah.' },
          { q: 'Apakah melayani pengiriman ke luar negeri?', a: 'Ya. Home Pandawa mengemas dan memuat kontainer di Kudus dan sudah mengirim ke Amerika Serikat, Inggris, Spanyol, Belanda, Belgia, Taiwan, Mauritius dan India.' },
          { q: 'Bagaimana cara mendapat penawaran harga?', a: 'Kirim gambar atau foto referensi beserta ukuran dan jumlah lewat WhatsApp atau email, lalu kami membalas dengan penawaran.' },
        ],
      },
    },
  },
  {
    slug: 'natural-river-stone-sinks',
    published: '2026-12-18',
    photo: 'sink-carving',
    category: 'sink-stone',
    readMinutes: 4,
    copy: {
      en: {
        title: 'Natural river stone sinks: how they are made and how to choose one',
        description: 'How hand-carved river stone sinks are made, from raw stone to polished basin, why no two are alike, and what to check when choosing a stone sink for a home, villa or hotel.',
        summary: 'A river stone sink is carved by hand from a single natural stone: the craftsman hollows the basin, shapes the outside and polishes the rim and bowl. Because every stone is different, each sink has its own shape, colour and veining, which is why they are popular for villas, hotels and bathrooms that want a natural look.',
        points: [
          'Each sink starts as one raw river stone.',
          'The basin is carved and polished by hand; the outside can stay rough or be smoothed.',
          'No two stone sinks are identical in shape or colour.',
          'Stone sinks pair well with a solid teak vanity.',
        ],
        body: `
<h2>How is a river stone sink made?</h2>
<p>It starts in the stone yard with a pile of raw river stones. A stone craftsman picks a stone of the right size, then carves the basin out of it by hand. The rim and the inside of the bowl are polished smooth, while the outside can be left rough to show the natural texture of the stone.</p>
<p>Finished sinks are stored in rows in the yard until they are packed with the rest of the order.</p>

<h2>Why does every stone sink look different?</h2>
<p>Each sink is cut from a different stone, so the colour, veins and outline are unique. A buyer ordering several sinks will get pieces that match in style and size, but not identical copies. Many buyers choose stone sinks for exactly this reason.</p>

<h2>How to choose a stone sink</h2>
<ul>
<li><strong>Shape:</strong> round, oval or rectangular, depending on the vanity and the room.</li>
<li><strong>Size:</strong> check the outside diameter or length against your counter, and the depth of the bowl.</li>
<li><strong>Finish:</strong> fully polished, or polished inside with a rough exterior.</li>
<li><strong>Mounting:</strong> most are set on top of the counter as a vessel sink, so plan the tap height to match.</li>
</ul>

<h2>Pairing a stone sink with a teak vanity</h2>
<p>We make teak vanities and cabinets in the same workshop, so the sink and the vanity can be planned and shipped together. Send us your bathroom dimensions and we can suggest a combination.</p>
`,
        faq: [
          { q: 'Is each river stone sink unique?', a: 'Yes. Each sink is carved from a single natural stone, so colour, veining and shape vary from piece to piece.' },
          { q: 'Can I order stone sinks together with a teak vanity?', a: 'Yes. Home Pandawa makes teak vanities and supplies stone sinks from Kudus, so both can be planned and shipped in one order.' },
        ],
      },
      id: {
        title: 'Wastafel batu kali alami: cara pembuatan dan cara memilihnya',
        description: 'Bagaimana wastafel batu kali pahat tangan dibuat, dari batu mentah sampai bak yang halus, kenapa tidak ada yang sama, dan apa yang perlu dicek saat memilih wastafel batu untuk rumah, vila atau hotel.',
        summary: 'Wastafel batu kali dipahat dengan tangan dari satu batu alam utuh: pengrajin melubangi bagian bak, membentuk sisi luar, lalu menghaluskan bibir dan bagian dalamnya. Karena setiap batu berbeda, setiap wastafel punya bentuk, warna dan serat sendiri, sehingga banyak dipilih untuk vila, hotel dan kamar mandi bernuansa alami.',
        points: [
          'Setiap wastafel berawal dari satu batu kali mentah.',
          'Bak dipahat dan dihaluskan dengan tangan; sisi luar bisa dibiarkan kasar atau dihaluskan.',
          'Tidak ada dua wastafel batu yang bentuk dan warnanya sama persis.',
          'Wastafel batu cocok dipadukan dengan kabinet wastafel dari jati solid.',
        ],
        body: `
<h2>Bagaimana wastafel batu kali dibuat?</h2>
<p>Semuanya berawal di halaman batu dengan tumpukan batu kali mentah. Pengrajin memilih batu dengan ukuran yang pas, lalu memahat bagian baknya dengan tangan. Bibir dan bagian dalam bak dihaluskan, sementara sisi luarnya bisa dibiarkan kasar untuk memperlihatkan tekstur alami batu.</p>
<p>Wastafel yang sudah jadi disimpan berjajar di halaman sampai dikemas bersama pesanan lainnya.</p>

<h2>Kenapa setiap wastafel batu berbeda?</h2>
<p>Setiap wastafel dipahat dari batu yang berbeda, sehingga warna, serat dan bentuknya unik. Pembeli yang memesan beberapa wastafel akan mendapat produk dengan gaya dan ukuran yang serasi, tetapi bukan salinan yang identik. Justru karena itulah banyak orang memilih wastafel batu.</p>

<h2>Cara memilih wastafel batu</h2>
<ul>
<li><strong>Bentuk:</strong> bulat, oval atau persegi panjang, menyesuaikan kabinet dan ruangan.</li>
<li><strong>Ukuran:</strong> cocokkan diameter atau panjang luar dengan meja, serta kedalaman baknya.</li>
<li><strong>Finishing:</strong> halus seluruhnya, atau halus di dalam dengan sisi luar kasar.</li>
<li><strong>Pemasangan:</strong> umumnya diletakkan di atas meja (vessel sink), jadi sesuaikan tinggi kerannya.</li>
</ul>

<h2>Memadukan wastafel batu dengan kabinet jati</h2>
<p>Kami membuat kabinet wastafel dan lemari jati di workshop yang sama, jadi wastafel dan kabinetnya bisa direncanakan dan dikirim bersama. Kirimkan ukuran kamar mandi Anda dan kami bisa menyarankan kombinasinya.</p>
`,
        faq: [
          { q: 'Apakah setiap wastafel batu kali unik?', a: 'Ya. Setiap wastafel dipahat dari satu batu alam, jadi warna, serat dan bentuknya berbeda-beda.' },
          { q: 'Apakah bisa pesan wastafel batu sekaligus kabinet jatinya?', a: 'Bisa. Home Pandawa membuat kabinet wastafel jati dan menyediakan wastafel batu dari Kudus, sehingga keduanya bisa dipesan dan dikirim dalam satu pesanan.' },
        ],
      },
    },
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find(article => article.slug === slug);

/** Newest first. */
export const sortedArticles = () => [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

/** Share image for an article: link previews (WhatsApp, Facebook) do not all read AVIF, so AVIF-only photos use the default JPEG. */
export function articleImage(article: Article): string {
  const avif = /^(hero-|oldwood-pile|process-warehouse)/.test(article.photo);
  return avif ? '/photos/responsive/og-default.jpg' : `/photos/responsive/${article.photo}-1080.webp`;
}
