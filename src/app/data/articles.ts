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
  {
    slug: 'stone-sink-bathroom-ideas',
    published: '2026-12-19',
    photo: 'sink-detail',
    category: 'sink-stone',
    readMinutes: 6,
    copy: {
      en: {
        title: 'Statement stone sinks: 7 bathroom ideas with natural stone and teak',
        description: 'Seven ways to make a hand-carved river stone sink the focal point of a bathroom, from tropical villas and small powder rooms to hotel suites, with practical tips on taps, sizing and care.',
        summary: 'A statement sink turns an ordinary bathroom into a room people remember, and natural stone is one of the easiest ways to get there. Pair a hand-carved river stone basin with a solid teak vanity, choose the shape to suit the room, and plan the tap height for a vessel sink before you build.',
        points: [
          'Designers are treating the sink as the focal point of the bathroom, often in natural stone with organic shapes.',
          'Stone and teak work together: warm wood softens the weight of the stone.',
          'A small bathroom is the best place for one bold piece, because you only need one.',
          'Vessel sinks sit on top of the counter, so the tap must be tall enough or wall-mounted.',
        ],
        body: `
<h2>Why is the sink becoming the focal point of the bathroom?</h2>
<p>Interior designers have moved away from plain white basins towards "statement sinks": pieces in natural stone, organic shapes and richer materials that give a bathroom its character. <a href="https://www.homesandgardens.com/bathrooms/statement-sink-trend" rel="noopener" target="_blank">Homes &amp; Gardens</a> points out that a small bathroom is the ideal place to spend on one special piece, since the smaller footprint keeps the rest of the cost down. Natural stone and natural textures also feature in many <a href="https://momsmoney.kontan.co.id/news/tren-interior-di-2026-yang-lebih-hangat-berkarakter-dan-nyaman-untuk-tinggal" rel="noopener" target="_blank">2026 interior forecasts</a>.</p>
<p>A river stone sink fits this trend naturally. Each one is <a href="/articles/natural-river-stone-sinks">carved by hand from a single stone</a>, so the shape, colour and veining are its own.</p>

<h2>7 bathroom ideas with a natural stone sink</h2>

<h3>1. The tropical villa bathroom</h3>
<p>Set a <a href="/products/snk-03">Chiseled Basin</a> with a rough outer face on a solid <a href="/products/snk-04">Teak Vanity</a>, then add plants and an open window or skylight. The raw stone and warm teak bring the garden inside. This is the combination villa owners ask us about most.</p>

<h3>2. One bold piece in a small powder room</h3>
<p>In a guest toilet there is room for only one feature, so make it the sink. A compact <a href="/products/snk-06">Square Basin</a> (listed at 40 × 40 cm) gives a strong, geometric shape without crowding a narrow counter. Keep the walls plain and let the stone do the work.</p>

<h3>3. A calm, spa-like bathroom</h3>
<p>For a soft, quiet room, choose the warm tones of the <a href="/products/snk-05">Cream Basin</a> with limewash or plaster walls, linen towels and a natural oil finish on the vanity. Light stone, light walls and wood grain create a relaxed space without looking cold.</p>

<h3>4. Dark wood and dark stone for contrast</h3>
<p>Rich, darker wood is replacing pale timber in <a href="https://www.forbes.com/sites/amandalauren/2026/12/08/10-interior-design-trends-going-away-in-2027/" rel="noopener" target="_blank">designers' forecasts for 2027</a>. Pair a deeper-toned teak vanity with the <a href="/products/snk-01">Grey Basin</a> and brass or black fittings for a bathroom that feels moody and grounded.</p>

<h3>5. Organic curves on straight lines</h3>
<p>An <a href="/products/snk-02">Oval Basin</a> on a straight, simple teak console is a classic pairing: the soft outline of the stone stands out against the clean lines of the wood. It suits modern homes that want one natural, irregular element.</p>

<h3>6. A double vanity for a family or master bathroom</h3>
<p>Two oval basins on a longer teak top give each person their own space. Because no two stones are identical, the pair will match in size and style but not be mirror copies, which keeps the look natural. We can make the vanity to your wall length.</p>

<h3>7. Hotel and guesthouse rooms with a signature look</h3>
<p>Boutique hotels use stone sinks to give every room the same signature while each basin is still one of a kind. When ordering a series, ask for sinks selected in the same shape and colour range, and plan the vanities and basins in one shipment.</p>

<h2>What should I check before buying a stone vessel sink?</h2>
<ul>
<li><strong>Size:</strong> check the outside length or diameter of the basin against the depth of your counter, and leave space for the tap behind it.</li>
<li><strong>Tap height:</strong> a vessel sink sits on top of the counter, so you need a tall deck-mounted tap or a wall-mounted tap that reaches over the rim.</li>
<li><strong>Counter height:</strong> because the basin adds height, many people choose a slightly lower vanity so the rim ends at a comfortable height.</li>
<li><strong>Drain:</strong> plan the waste position in the vanity before installation.</li>
<li><strong>Finish:</strong> fully polished, or polished inside with a rough exterior.</li>
</ul>

<h2>How do I care for a natural stone sink?</h2>
<p>Natural stone is a living material. Wipe the basin dry after use, clean it with mild soap and water, and avoid strong acidic or bleach-based cleaners, which can dull the surface. Many installers apply a stone sealer, which helps the basin resist stains from soap, cosmetics and hard water; ask your installer which product suits your stone. Over time, a stone sink gains a soft patina, which is part of its charm.</p>

<h2>Planning the sink and the vanity together</h2>
<p>We carve stone sinks and build teak vanities in Kudus, Central Java, so both can be planned around your bathroom and shipped together. Send us your wall width, the room photo and the style you like, and we will suggest a combination.</p>
`,
        faq: [
          { q: 'What is a statement sink?', a: 'A statement sink is a basin chosen to be the focal point of a bathroom, usually in a striking material such as natural stone or in an unusual, organic shape.' },
          { q: 'Is a stone sink a good choice for a small bathroom?', a: 'Yes. A compact stone basin, such as a 40 × 40 cm square sink, gives a small bathroom one strong feature without taking up more space.' },
          { q: 'What tap do I need for a stone vessel sink?', a: 'A vessel sink sits on top of the counter, so it needs a tall deck-mounted tap or a wall-mounted tap long enough to reach over the rim.' },
          { q: 'How do I clean a natural stone sink?', a: 'Use mild soap and water, wipe it dry after use and avoid strong acidic or bleach-based cleaners. A stone sealer helps it resist stains.' },
          { q: 'Can I order a stone sink and a teak vanity together?', a: 'Yes. Home Pandawa makes teak vanities and hand-carved river stone sinks in Kudus, so both can be planned and shipped in one order.' },
        ],
      },
      id: {
        title: '7 inspirasi kamar mandi dengan wastafel batu alam dan kabinet jati',
        description: 'Tujuh cara menjadikan wastafel batu kali pahat tangan sebagai titik fokus kamar mandi, dari vila tropis dan toilet tamu yang kecil sampai kamar hotel, lengkap dengan tips keran, ukuran dan perawatan.',
        summary: 'Wastafel yang menonjol bisa mengubah kamar mandi biasa menjadi ruang yang berkesan, dan batu alam adalah salah satu cara termudah untuk mencapainya. Padukan wastafel batu kali pahat tangan dengan kabinet jati solid, pilih bentuk yang sesuai ruangan, dan rencanakan tinggi keran sebelum dipasang.',
        points: [
          'Desainer kini menjadikan wastafel sebagai titik fokus kamar mandi, sering dari batu alam dengan bentuk organik.',
          'Batu dan jati saling melengkapi: kayu yang hangat menyeimbangkan kesan berat dari batu.',
          'Kamar mandi kecil justru tempat terbaik untuk satu barang yang mencolok.',
          'Wastafel meja (vessel) duduk di atas meja, jadi kerannya harus cukup tinggi atau dipasang di dinding.',
        ],
        body: `
<h2>Kenapa wastafel kini jadi pusat perhatian kamar mandi?</h2>
<p>Banyak desainer interior mulai meninggalkan wastafel putih polos dan beralih ke "statement sink": wastafel dari batu alam, berbentuk organik atau dari material yang lebih kaya, yang memberi kamar mandi karakter. Majalah <a href="https://www.homesandgardens.com/bathrooms/statement-sink-trend" rel="noopener" target="_blank">Homes &amp; Gardens</a> menyebut kamar mandi kecil sebagai tempat paling pas untuk satu barang istimewa, karena luasnya yang kecil membuat biaya keseluruhan tetap terkendali. Batu alam dan tekstur alami juga muncul di banyak <a href="https://momsmoney.kontan.co.id/news/tren-interior-di-2026-yang-lebih-hangat-berkarakter-dan-nyaman-untuk-tinggal" rel="noopener" target="_blank">prediksi tren interior 2026</a>.</p>
<p>Wastafel batu kali sangat cocok dengan tren ini. Setiap wastafel <a href="/id/articles/natural-river-stone-sinks">dipahat dengan tangan dari satu batu utuh</a>, sehingga bentuk, warna dan seratnya tidak ada yang sama.</p>

<h2>7 inspirasi kamar mandi dengan wastafel batu alam</h2>

<h3>1. Kamar mandi vila tropis</h3>
<p>Letakkan <a href="/id/products/snk-03">Chiseled Basin</a> dengan sisi luar yang masih kasar di atas <a href="/id/products/snk-04">Teak Vanity</a> dari jati solid, lalu tambahkan tanaman dan jendela atau skylight. Batu mentah dan jati yang hangat membawa suasana taman ke dalam ruangan. Kombinasi ini yang paling sering ditanyakan pemilik vila kepada kami.</p>

<h3>2. Satu wastafel mencolok di toilet tamu yang kecil</h3>
<p>Di toilet tamu hanya ada tempat untuk satu elemen utama, jadi jadikan wastafel sebagai pusatnya. <a href="/id/products/snk-06">Square Basin</a> yang ringkas (tercantum 40 × 40 cm) memberi bentuk geometris yang tegas tanpa memenuhi meja yang sempit. Biarkan dindingnya polos dan biarkan batu yang berbicara.</p>

<h3>3. Kamar mandi tenang seperti spa</h3>
<p>Untuk ruangan yang lembut dan tenang, pilih warna krem hangat dari <a href="/id/products/snk-05">Cream Basin</a> dengan dinding plester atau acian, handuk linen, dan kabinet jati berfinishing minyak alami. Batu terang, dinding terang dan serat kayu menciptakan suasana santai tanpa terasa dingin.</p>

<h3>4. Kontras kayu gelap dan batu gelap</h3>
<p>Kayu yang lebih gelap dan kaya warna mulai menggantikan kayu terang dalam <a href="https://www.forbes.com/sites/amandalauren/2026/12/08/10-interior-design-trends-going-away-in-2027/" rel="noopener" target="_blank">prediksi para desainer untuk 2027</a>. Padukan kabinet jati bernada lebih gelap dengan <a href="/id/products/snk-01">Grey Basin</a> serta keran kuningan atau hitam untuk kamar mandi yang terasa hangat dan berkarakter.</p>

<h3>5. Lengkung organik di atas garis lurus</h3>
<p><a href="/id/products/snk-02">Oval Basin</a> di atas konsol jati yang lurus dan sederhana adalah paduan klasik: garis batu yang lembut tampil menonjol di antara garis kayu yang bersih. Cocok untuk rumah modern yang ingin satu elemen alami yang tidak beraturan.</p>

<h3>6. Wastafel ganda untuk kamar mandi keluarga</h3>
<p>Dua wastafel oval di atas meja jati yang lebih panjang memberi setiap orang ruangnya sendiri. Karena tidak ada dua batu yang identik, keduanya serasi dalam ukuran dan gaya tetapi bukan salinan persis, sehingga tampilannya tetap alami. Kabinetnya bisa kami buat sesuai panjang dinding Anda.</p>

<h3>7. Kamar hotel dan guesthouse dengan ciri khas</h3>
<p>Hotel butik memakai wastafel batu untuk memberi setiap kamar ciri khas yang sama, sementara setiap wastafel tetap satu-satunya. Saat memesan dalam jumlah banyak, minta wastafel dipilih dalam bentuk dan rentang warna yang sama, dan rencanakan kabinet serta wastafelnya dalam satu pengiriman.</p>

<h2>Apa yang perlu dicek sebelum membeli wastafel batu?</h2>
<ul>
<li><strong>Ukuran:</strong> cocokkan panjang atau diameter luar wastafel dengan kedalaman meja, dan sisakan ruang untuk keran di belakangnya.</li>
<li><strong>Tinggi keran:</strong> wastafel meja duduk di atas meja, jadi butuh keran meja yang tinggi atau keran dinding yang menjangkau melewati bibir wastafel.</li>
<li><strong>Tinggi meja:</strong> karena wastafel menambah tinggi, banyak orang memilih kabinet yang sedikit lebih rendah agar bibir wastafel tetap nyaman dipakai.</li>
<li><strong>Saluran pembuangan:</strong> tentukan posisi pipa buangan di kabinet sebelum pemasangan.</li>
<li><strong>Finishing:</strong> halus seluruhnya, atau halus di dalam dengan sisi luar kasar.</li>
</ul>

<h2>Bagaimana cara merawat wastafel batu alam?</h2>
<p>Batu alam adalah material yang hidup. Lap kering setelah dipakai, bersihkan dengan sabun lembut dan air, dan hindari pembersih asam atau pemutih yang keras karena bisa membuat permukaannya kusam. Banyak tukang memberi lapisan sealer batu agar wastafel lebih tahan noda dari sabun, kosmetik dan air sadah; tanyakan produk yang cocok kepada tukang Anda. Seiring waktu, wastafel batu akan memiliki patina yang lembut, dan itu bagian dari pesonanya.</p>

<h2>Merencanakan wastafel dan kabinet sekaligus</h2>
<p>Kami memahat wastafel batu dan membuat kabinet jati di Kudus, Jawa Tengah, jadi keduanya bisa dirancang sesuai kamar mandi Anda dan dikirim bersama. Kirimkan lebar dinding, foto ruangan dan gaya yang Anda suka, dan kami akan menyarankan kombinasinya.</p>
`,
        faq: [
          { q: 'Apa itu statement sink?', a: 'Statement sink adalah wastafel yang dipilih untuk menjadi titik fokus kamar mandi, biasanya dari material yang mencolok seperti batu alam atau dengan bentuk organik yang tidak biasa.' },
          { q: 'Apakah wastafel batu cocok untuk kamar mandi kecil?', a: 'Cocok. Wastafel batu yang ringkas, misalnya wastafel persegi 40 × 40 cm, memberi kamar mandi kecil satu elemen kuat tanpa memakan banyak tempat.' },
          { q: 'Keran apa yang dibutuhkan untuk wastafel batu meja?', a: 'Wastafel meja duduk di atas meja, jadi butuh keran meja yang tinggi atau keran dinding yang cukup panjang untuk menjangkau melewati bibir wastafel.' },
          { q: 'Bagaimana cara membersihkan wastafel batu alam?', a: 'Gunakan sabun lembut dan air, lap kering setelah dipakai, dan hindari pembersih asam atau pemutih yang keras. Lapisan sealer batu membantu wastafel lebih tahan noda.' },
          { q: 'Apakah bisa pesan wastafel batu sekaligus kabinet jatinya?', a: 'Bisa. Home Pandawa membuat kabinet jati dan wastafel batu kali pahat tangan di Kudus, sehingga keduanya bisa direncanakan dan dikirim dalam satu pesanan.' },
        ],
      },
    },
  },
  {
    slug: 'is-reclaimed-teak-sustainable',
    published: '2026-12-19',
    photo: 'hero-workshop',
    category: 'table',
    readMinutes: 6,
    copy: {
      en: {
        title: 'Is reclaimed teak sustainable? What eco-conscious buyers should check',
        description: 'Why reusing old teak is one of the more sustainable ways to buy solid wood furniture, where the limits are, how to spot greenwashing, and the questions to ask a workshop before you order.',
        summary: 'Reclaimed teak is usually a more sustainable choice than newly felled timber, because it gives wood that already exists a second life instead of cutting another tree. It is not automatically "green", though: what matters is where the boards really come from, how the piece is finished, and whether it is built to last for decades.',
        points: [
          'Reusing old timber avoids felling new trees for the same piece of furniture.',
          'Re-sawing, finishing and shipping still use energy, so reclaimed is "lower impact", not "zero impact".',
          'A durable piece that lasts for decades is the most sustainable furniture you can buy.',
          'Ask for photos of the raw boards and a clear answer on whether a piece is reclaimed or new teak.',
        ],
        body: `
<h2>Why are more buyers asking for sustainable furniture?</h2>
<p>Sustainability has moved from a niche to a mainstream buying question. Market research firm Mordor Intelligence estimates that reclaimed and FSC-certified wood made up roughly a third of sustainable furniture sales in the United States and Europe in 2025 (<a href="https://www.firstchair.app/blog/sustainable-furniture-demand-statistics" rel="noopener" target="_blank">summary of the figures</a>). Designers are also moving away from fast, seasonal furniture towards <a href="https://www.forbes.com/sites/amandalauren/2026/12/08/10-interior-design-trends-going-away-in-2027/" rel="noopener" target="_blank">fewer, more considered pieces</a> that are meant to stay.</p>
<p>Reclaimed teak sits right in the middle of both trends. But "reclaimed" on a label is not proof on its own, so it helps to know what makes it sustainable and what to check.</p>

<h2>What makes reclaimed teak more sustainable than new timber?</h2>
<ul>
<li><strong>No new tree is cut for the piece.</strong> The timber comes from old houses, warehouses and other structures that are being taken down. Without reuse, much of that wood would be burned or left to rot.</li>
<li><strong>The wood is already seasoned.</strong> Old teak has dried for decades, so it is stable and less likely to crack or warp. A stable piece lasts longer and is less likely to be thrown away.</li>
<li><strong>Teak is naturally durable.</strong> Its natural oils help it resist moisture and insects, which is why the boards survive long enough to be reused at all.</li>
</ul>
<p>You can read more about where the timber comes from in our <a href="/articles/reclaimed-teak-furniture-guide">guide to reclaimed teak furniture</a>.</p>

<h2>Is reclaimed teak always the greener option?</h2>
<p>Not automatically. Removing nails, re-sawing, drying, sanding and finishing all use labour and energy, and so does shipping a container across the world. Reclaimed timber lowers the impact of a piece; it does not remove it. A reclaimed table that falls apart in five years is worse than a well-made table that lasts fifty.</p>
<p>Not every "teak" piece on the market is reclaimed, either. Many workshops, including ours, also work with new, premium selected teak when a buyer wants a more uniform look. That is a legitimate choice, but you should know which one you are buying.</p>

<h2>How can I spot greenwashing in furniture?</h2>
<p>Be careful with vague words such as "eco", "natural" or "green" used without any detail. Ask the workshop:</p>
<ol>
<li>Is this piece made from reclaimed teak, new teak or a mix?</li>
<li>Where does the reclaimed timber come from? Can you show photos of the raw boards before they are worked?</li>
<li>What finish is used: a natural oil, or a synthetic lacquer?</li>
<li>Is the piece solid wood throughout, or veneer over board?</li>
<li>What timber legality documents can you provide for export? (This matters more and more, for example for buyers in the EU.)</li>
</ol>
<p>A workshop that answers these questions clearly, with photos, is usually one you can trust. If the answers are vague, take that as a warning sign.</p>

<h2>Does the finish matter for sustainability?</h2>
<p>Yes. A natural oil finish soaks into the wood rather than sealing it under a thick plastic-like film. It can be refreshed at home with a cloth when the surface looks dry, instead of being stripped and re-sprayed. We finish our furniture with natural oils for this reason, and because it lets the grain of the old teak show.</p>

<h2>Why is durability the most sustainable feature of all?</h2>
<p>The greenest piece of furniture is the one you never have to replace. Look for solid timber, traditional joinery such as mortise and tenon, and a design you will still like in twenty years. Good teak furniture can be repaired, re-oiled and passed on, which is exactly how the old timber in a reclaimed piece came to be available in the first place.</p>

<h2>Choosing reclaimed teak for your home or project</h2>
<p>Our workshop in Kudus, Central Java, sorts reclaimed teak by hand and builds dining sets, tables, cabinets and sideboards from it, or from premium selected teak if you prefer. Ask us which timber a piece is made from, and we will show you.</p>
`,
        faq: [
          { q: 'Is reclaimed teak sustainable?', a: 'Generally yes. Reclaimed teak reuses timber from old buildings instead of felling new trees, and its seasoned, durable wood makes furniture that lasts for decades. Processing and shipping still have an impact, so it is lower impact rather than zero impact.' },
          { q: 'Is reclaimed teak better than new teak?', a: 'Reclaimed teak avoids new felling and is already seasoned, and it shows the marks of its history. New, well-sourced teak gives a more uniform look. Both can make durable furniture; the important thing is knowing which one you are buying.' },
          { q: 'How do I know furniture is really made from reclaimed wood?', a: 'Ask the workshop where the timber comes from and for photos of the raw boards before they are worked. Nail holes, old saw marks and colour changes are typical of genuine reclaimed teak.' },
          { q: 'What finish is most eco-friendly for teak furniture?', a: 'A natural oil finish is a good choice: it soaks into the wood, can be refreshed at home, and does not need to be stripped and re-sprayed.' },
        ],
      },
      id: {
        title: 'Furnitur ramah lingkungan: apakah jati bekas benar-benar lebih hijau?',
        description: 'Kenapa memakai ulang kayu jati tua termasuk cara paling ramah lingkungan untuk membeli furnitur kayu solid, apa batasannya, cara mengenali klaim hijau palsu, dan pertanyaan yang perlu diajukan sebelum memesan.',
        summary: 'Jati bekas (reclaimed) umumnya lebih ramah lingkungan daripada kayu yang baru ditebang, karena memberi kehidupan kedua pada kayu yang sudah ada tanpa menebang pohon lagi. Tapi tidak otomatis "hijau": yang menentukan adalah asal papan yang sebenarnya, jenis finishing, dan apakah furniturnya dibuat untuk bertahan puluhan tahun.',
        points: [
          'Memakai ulang kayu tua berarti tidak perlu menebang pohon baru untuk furnitur yang sama.',
          'Memotong ulang, finishing dan pengiriman tetap memakai energi, jadi jati bekas itu "dampak lebih rendah", bukan "tanpa dampak".',
          'Furnitur yang awet puluhan tahun adalah furnitur paling ramah lingkungan.',
          'Minta foto papan mentah dan jawaban jelas apakah produk dibuat dari jati bekas atau jati baru.',
        ],
        body: `
<h2>Kenapa makin banyak pembeli mencari furnitur ramah lingkungan?</h2>
<p>Keberlanjutan sudah menjadi pertimbangan utama saat membeli furnitur, bukan lagi hal khusus. Lembaga riset pasar Mordor Intelligence memperkirakan kayu reclaimed dan kayu bersertifikat FSC menyumbang sekitar sepertiga penjualan furnitur berkelanjutan di Amerika Serikat dan Eropa pada 2025 (<a href="https://www.firstchair.app/blog/sustainable-furniture-demand-statistics" rel="noopener" target="_blank">ringkasan datanya</a>). Para desainer juga mulai meninggalkan furnitur musiman yang cepat ganti, dan beralih ke <a href="https://www.forbes.com/sites/amandalauren/2026/12/08/10-interior-design-trends-going-away-in-2027/" rel="noopener" target="_blank">barang yang lebih sedikit tetapi lebih dipikirkan</a> dan dipakai lama.</p>
<p>Jati bekas ada tepat di tengah kedua tren ini. Namun tulisan "reclaimed" di label belum tentu bukti, jadi penting untuk tahu apa yang membuatnya ramah lingkungan dan apa yang perlu dicek.</p>

<h2>Apa yang membuat jati bekas lebih ramah lingkungan daripada kayu baru?</h2>
<ul>
<li><strong>Tidak ada pohon baru yang ditebang.</strong> Kayunya berasal dari rumah tua, gudang dan bangunan lain yang dibongkar. Tanpa dipakai ulang, banyak dari kayu itu akan dibakar atau dibiarkan lapuk.</li>
<li><strong>Kayunya sudah kering alami.</strong> Jati tua sudah mengering selama puluhan tahun, sehingga stabil dan lebih jarang retak atau melengkung. Furnitur yang stabil lebih awet dan tidak cepat dibuang.</li>
<li><strong>Jati memang awet.</strong> Minyak alaminya membantu menahan lembap dan serangga, itulah sebabnya papan jati bisa bertahan cukup lama untuk dipakai ulang.</li>
</ul>
<p>Penjelasan lebih lengkap soal asal kayunya ada di <a href="/id/articles/reclaimed-teak-furniture-guide">panduan furnitur jati daur ulang</a> kami.</p>

<h2>Apakah jati bekas selalu pilihan yang lebih hijau?</h2>
<p>Tidak otomatis. Mencabut paku, memotong ulang, mengeringkan, mengamplas dan finishing semuanya butuh tenaga dan energi, begitu juga mengirim kontainer ke luar negeri. Kayu bekas menurunkan dampak lingkungan sebuah furnitur, tetapi tidak menghapusnya. Meja jati bekas yang rusak dalam lima tahun lebih buruk daripada meja yang dibuat dengan baik dan awet lima puluh tahun.</p>
<p>Tidak semua furnitur "jati" di pasaran juga terbuat dari jati bekas. Banyak workshop, termasuk kami, juga memakai jati baru pilihan ketika pembeli ingin tampilan yang lebih rata. Itu pilihan yang sah, tetapi Anda perlu tahu mana yang Anda beli.</p>

<h2>Bagaimana cara mengenali klaim "ramah lingkungan" yang palsu?</h2>
<p>Hati-hati dengan kata-kata umum seperti "eco", "natural" atau "hijau" tanpa penjelasan. Tanyakan kepada workshop:</p>
<ol>
<li>Apakah produk ini dari jati bekas, jati baru, atau campuran?</li>
<li>Dari mana asal jati bekasnya? Apakah bisa dikirimi foto papan mentah sebelum dikerjakan?</li>
<li>Finishing apa yang dipakai: minyak alami atau pernis sintetis?</li>
<li>Apakah seluruhnya kayu solid, atau lapisan veneer di atas papan?</li>
<li>Dokumen legalitas kayu apa yang bisa disediakan untuk ekspor? (Ini makin penting, misalnya untuk pembeli di Uni Eropa.)</li>
</ol>
<p>Workshop yang bisa menjawab dengan jelas dan disertai foto biasanya bisa dipercaya. Kalau jawabannya mengambang, anggap itu tanda bahaya.</p>

<h2>Apakah finishing berpengaruh?</h2>
<p>Ya. Finishing minyak alami meresap ke dalam kayu, bukan menutupnya dengan lapisan tebal seperti plastik. Saat permukaan terlihat kering, cukup diolesi ulang dengan kain di rumah, tanpa perlu dikerok dan disemprot ulang. Karena itu kami memakai minyak alami untuk furnitur kami, dan juga karena serat jati tuanya jadi terlihat jelas.</p>

<h2>Kenapa keawetan adalah ciri paling ramah lingkungan?</h2>
<p>Furnitur paling hijau adalah furnitur yang tidak perlu diganti. Pilih kayu solid, sambungan tradisional seperti purus dan lubang (mortise and tenon), dan desain yang masih Anda sukai dua puluh tahun lagi. Furnitur jati yang baik bisa diperbaiki, diminyaki ulang dan diwariskan, dan dari situlah kayu tua di furnitur jati bekas berasal.</p>

<h2>Memilih jati bekas untuk rumah atau proyek Anda</h2>
<p>Workshop kami di Kudus, Jawa Tengah, memilah jati bekas dengan tangan dan membuatnya menjadi set meja makan, meja, lemari dan dressoir, atau dari jati pilihan jika Anda lebih suka. Tanyakan kepada kami kayu apa yang dipakai untuk sebuah produk, dan kami akan menunjukkannya.</p>
`,
        faq: [
          { q: 'Apakah jati bekas ramah lingkungan?', a: 'Umumnya ya. Jati bekas memakai ulang kayu dari bangunan tua tanpa menebang pohon baru, dan kayunya yang sudah kering dan awet menghasilkan furnitur yang tahan puluhan tahun. Proses dan pengirimannya tetap berdampak, jadi dampaknya lebih rendah, bukan nol.' },
          { q: 'Lebih bagus jati bekas atau jati baru?', a: 'Jati bekas tidak memerlukan penebangan baru, sudah kering alami, dan menampilkan jejak sejarahnya. Jati baru yang asal-usulnya jelas memberi tampilan lebih rata. Keduanya bisa menghasilkan furnitur yang awet; yang penting Anda tahu mana yang dibeli.' },
          { q: 'Bagaimana memastikan furnitur benar-benar dari kayu bekas?', a: 'Tanyakan asal kayunya dan minta foto papan mentah sebelum dikerjakan. Bekas lubang paku, bekas gergaji lama dan perbedaan warna adalah ciri khas jati bekas asli.' },
          { q: 'Finishing apa yang paling ramah lingkungan untuk furnitur jati?', a: 'Finishing minyak alami adalah pilihan yang baik: meresap ke kayu, bisa dirawat ulang di rumah, dan tidak perlu dikerok lalu disemprot ulang.' },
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
