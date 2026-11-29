import { BudgetKit, ColorSector, PartMeta, QuizQuestion } from '../types';

export const LEARNING_PARTS: PartMeta[] = [
  {
    id: 'misteri',
    number: '01',
    title: 'Misteri Warna Sekunder',
    subtitle: 'Eksplorasi Lab Pencampuran',
    stemFocus: 'Science · Eksperimen',
    description:
      'Pecahkan misteri bagaimana tiga bahan warna dasar murah dapat menghasilkan warna jingga, hijau, dan ungu melalui percobaan tetes pigmen.',
  },
  {
    id: 'kenali',
    number: '02',
    title: 'Kenali Warna Sekunder',
    subtitle: 'Diagram Warna & Analisis STEM',
    stemFocus: 'STEM · Konsep & Geometri',
    description:
      'Pelajari macam-macam warna dalam seni rupa, sudut 60° pada lingkaran warna, sains serapan cahaya, serta pilihan bahan lukis yang hemat.',
  },
  {
    id: 'rancang',
    number: '03',
    title: 'Rancang Warna Sekunder',
    subtitle: 'Proyek Diagram Bahan Murah',
    stemFocus: 'Engineering · Math',
    description:
      'Rancang diagram lingkaran warna buatanmu sendiri dengan memilih paket bahan lukis murah, menghitung biaya, dan menguji ketepatan posisi warna.',
  },
  {
    id: 'kuis',
    number: '04',
    title: 'Kuis Warna Sekunder',
    subtitle: 'Evaluasi Pemahaman STEM',
    stemFocus: 'Evaluasi · 8 Soal',
    description:
      'Uji pemahamanmu mengenai pencampuran warna sekunder, rasio campuran, geometri lingkaran warna, dan efisiensi bahan lukis sederhana.',
  },
];

export const COLOR_SECTORS: ColorSector[] = [
  {
    id: 'merah',
    name: 'Merah',
    category: 'Primer',
    angle: 0,
    hex: '#E11D48',
    textHex: '#FFFFFF',
    formula: 'Warna dasar murni (tidak dibuat dari campuran warna lain)',
    ratio: '1 : 0',
    scienceNote:
      'Pigmen merah menyerap gelombang cahaya hijau dan biru, lalu memantulkan gelombang merah ke mata kita.',
    cheapMaterial: 'Cat poster merah ekonomis, ekstrak buah naga merah, atau kesumba.',
    visualCharacter: 'Hangat, tegas, menarik perhatian sebagai titik fokus karya.',
  },
  {
    id: 'jingga',
    name: 'Jingga',
    category: 'Sekunder',
    angle: 60,
    hex: '#F97316',
    textHex: '#FFFFFF',
    formula: 'Merah + Kuning',
    ratio: '1 : 1',
    scienceNote:
      'Campuran seimbang pigmen merah dan kuning hanya menyisakan pantulan spektrum jingga yang cerah.',
    cheapMaterial: 'Campuran ekstrak buah naga merah + kunyit, atau cat poster merah + kuning.',
    visualCharacter: 'Hangat, ceria, dan sering memberi kesan energi serta kedekatan.',
  },
  {
    id: 'kuning',
    name: 'Kuning',
    category: 'Primer',
    angle: 120,
    hex: '#EAB308',
    textHex: '#0F172A',
    formula: 'Warna dasar murni (tidak dibuat dari campuran warna lain)',
    ratio: '1 : 0',
    scienceNote:
      'Pigmen kuning menyerap cahaya biru dan memantulkan cahaya merah serta hijau yang ditangkap mata sebagai kuning.',
    cheapMaterial: 'Parutan/ekstrak kunyit dapur, cat air kuning siswa, atau cat poster kuning.',
    visualCharacter: 'Terang, ringan, dan efektif memberi kesan cahaya pada lukisan.',
  },
  {
    id: 'hijau',
    name: 'Hijau',
    category: 'Sekunder',
    angle: 180,
    hex: '#16A34A',
    textHex: '#FFFFFF',
    formula: 'Kuning + Biru',
    ratio: '1 : 1',
    scienceNote:
      'Pigmen kuning menyerap biru, sedangkan pigmen biru menyerap merah; keduanya bersama-sama memantulkan hijau.',
    cheapMaterial: 'Campuran kunyit + bunga telang, daun pandan/suji tumbuk, atau cat kuning + biru.',
    visualCharacter: 'Sejuk, alami, menenangkan, dan identik dengan nuansa tumbuhan.',
  },
  {
    id: 'biru',
    name: 'Biru',
    category: 'Primer',
    angle: 240,
    hex: '#2563EB',
    textHex: '#FFFFFF',
    formula: 'Warna dasar murni (tidak dibuat dari campuran warna lain)',
    ratio: '1 : 0',
    scienceNote:
      'Pigmen biru menyerap gelombang cahaya merah dan kuning, lalu memantulkan panjang gelombang biru.',
    cheapMaterial: 'Ekstrak bunga telang, cat poster biru ekonomis, atau pewarna biru siswa.',
    visualCharacter: 'Sejuk, tenang, dan memberi kesan kedalaman ruang atau kejauhan.',
  },
  {
    id: 'ungu',
    name: 'Ungu',
    category: 'Sekunder',
    angle: 300,
    hex: '#9333EA',
    textHex: '#FFFFFF',
    formula: 'Merah + Biru',
    ratio: '1 : 1',
    scienceNote:
      'Campuran pigmen merah dan biru menyerap spektrum hijau dan kuning sehingga memantulkan rona ungu.',
    cheapMaterial: 'Campuran buah naga + bunga telang, kubis ungu, atau cat merah + biru.',
    visualCharacter: 'Sejuk-misterius, artistik, dan kaya kontras jika disandingkan dengan kuning.',
  },
];

export const BUDGET_KITS: BudgetKit[] = [
  {
    id: 'pewarna-alami',
    name: 'Paket Pewarna Alami Dapur & Taman',
    subtitle: 'Paling hemat dan ramah lingkungan',
    totalCost: 4500,
    commercialSixColorCost: 24000,
    materials: {
      merah: 'Ekstrak Buah Naga Merah (1 buah kecil)',
      kuning: 'Parutan Kunyit + Air Hangat (2 ruas)',
      biru: 'Seduhan Bunga Telang Pekat (15 kuntum)',
      media: 'Kertas gambar A4 + kuas bambu/cotton bud + tutup botol bekas',
    },
    pros: 'Sangat murah, aman di kulit, mudah didapat di lingkungan rumah dan sekolah.',
    dryingTime: '5–8 menit (tipis di kertas gambar)',
  },
  {
    id: 'cat-air-siswa',
    name: 'Paket Cat Air Primer Siswa (3 Tube)',
    subtitle: 'Ringan, mudah larut, praktis dibawa',
    totalCost: 6000,
    commercialSixColorCost: 24000,
    materials: {
      merah: 'Cat Air Merah Primer (Rp 2.000/tube)',
      kuning: 'Cat Air Kuning Primer (Rp 2.000/tube)',
      biru: 'Cat Air Biru Primer (Rp 2.000/tube)',
      media: 'Kertas gambar + kuas siswa + palet bekas wadah telur/tutup botol',
    },
    pros: 'Transparansi bagus, mudah diukur per tetes untuk menguji rasio 1:1.',
    dryingTime: '3–5 menit',
  },
  {
    id: 'poster-ekonomis',
    name: 'Paket Cat Poster 3 Warna Ekonomis',
    subtitle: 'Warna pekat, menutup rata untuk diagram',
    totalCost: 9000,
    commercialSixColorCost: 24000,
    materials: {
      merah: 'Cat Poster Merah Botol Kecil (Rp 3.000)',
      kuning: 'Cat Poster Kuning Botol Kecil (Rp 3.000)',
      biru: 'Cat Poster Biru Botol Kecil (Rp 3.000)',
      media: 'Karton manila bekas kemasan + kuas pipih + sendok takar plastik',
    },
    pros: 'Hasil warna sekunder sangat solid, tegas, dan cocok untuk pajangan diagram kelas.',
    dryingTime: '4–6 menit',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Klasifikasi Warna',
    question: 'Dalam teori warna seni rupa (RYB), manakah kelompok yang seluruhnya termasuk warna primer?',
    options: [
      'Merah, Jingga, dan Kuning',
      'Merah, Kuning, dan Biru',
      'Jingga, Hijau, dan Ungu',
      'Kuning, Hijau, dan Biru',
    ],
    correctIndex: 1,
    explanation:
      'Merah, Kuning, dan Biru adalah warna primer (warna pokok) karena tidak dapat dibentuk dari campuran warna lain, tetapi menjadi dasar pembentuk warna sekunder.',
  },
  {
    id: 2,
    topic: 'Pembentukan Warna Sekunder',
    question: 'Jika siswa mencampurkan ekstrak kunyit (kuning) dan seduhan bunga telang (biru) dengan takaran seimbang 1 : 1, warna sekunder apa yang terbentuk?',
    swatchPair: ['#EAB308', '#2563EB'],
    options: ['Jingga', 'Ungu', 'Hijau', 'Cokelat'],
    correctIndex: 2,
    explanation:
      'Kuning dicampur dengan Biru dalam perbandingan seimbang (1:1) menghasilkan warna sekunder Hijau.',
  },
  {
    id: 3,
    topic: 'Pembentukan Warna Sekunder',
    question: 'Untuk mengisi sektor warna Jingga pada diagram lingkaran warna hanya dengan bahan dasar murah, campuran manakah yang tepat?',
    swatchPair: ['#E11D48', '#EAB308'],
    options: [
      'Merah + Biru (1 : 1)',
      'Kuning + Biru (1 : 1)',
      'Merah + Kuning (1 : 1)',
      'Merah + Hijau (1 : 1)',
    ],
    correctIndex: 2,
    explanation:
      'Warna sekunder Jingga terbentuk dari pencampuran warna primer Merah dan Kuning dengan rasio seimbang 1:1.',
  },
  {
    id: 4,
    topic: 'Matematika Rasio Pigmen',
    question: 'Dina mencampur 4 tetes cat Merah dan 1 tetes cat Biru. Mengapa hasilnya bukan Ungu murni, melainkan Merah Keunguan?',
    options: [
      'Karena rasio campurannya tidak seimbang (4 : 1, bukan 1 : 1)',
      'Karena Merah dan Biru adalah sesama warna sekunder',
      'Karena air pencampur membuat warna menjadi primer kembali',
      'Karena warna Ungu hanya bisa dibuat dengan 3 warna sekaligus',
    ],
    correctIndex: 0,
    explanation:
      'Warna sekunder murni memerlukan takaran seimbang (1:1). Rasio 4:1 membuat pigmen merah mendominasi sehingga menghasilkan warna antara (tersier) merah-ungu.',
  },
  {
    id: 5,
    topic: 'Matematika & Rekayasa Diagram',
    question: 'Sebuah lingkaran penuh memiliki sudut 360°. Jika kamu merancang diagram warna berisi 6 bagian sama besar (3 primer dan 3 sekunder), berapa besar sudut setiap sektor warna?',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 2,
    explanation:
      '360° dibagi 6 sektor warna sama dengan 60° per sektor. Ketepatan sudut ini membuat tata letak diagram lingkaran warna rapi dan simetris.',
  },
  {
    id: 6,
    topic: 'Sains Pigmen Warna',
    question: 'Mengapa pencampuran cat Merah, Kuning, dan Biru pada kertas disebut pencampuran subtraktif?',
    options: [
      'Karena pigmen cat memancarkan cahaya listrik sendiri',
      'Karena tiap pigmen menyerap sebagian gelombang cahaya dan hanya memantulkan sisanya',
      'Karena cat selalu mengurangi berat kertas gambar',
      'Karena warna primer tidak memantulkan cahaya sama sekali',
    ],
    correctIndex: 1,
    explanation:
      'Pada bahan lukis (pigmen), setiap warna bekerja dengan menyerap (mengurangi/subtraktif) spektrum cahaya tertentu dan memantulkan spektrum warna yang terlihat oleh mata.',
  },
  {
    id: 7,
    topic: 'Posisi Lingkaran Warna',
    question: 'Pada diagram lingkaran warna berurutan searah jarum jam, warna sekunder apakah yang posisinya tepat berada di antara Biru dan Merah?',
    swatchPair: ['#2563EB', '#E11D48'],
    options: ['Hijau', 'Jingga', 'Ungu', 'Kuning'],
    correctIndex: 2,
    explanation:
      'Warna sekunder selalu diletakkan di antara dua warna primer pembentuknya. Di antara Biru dan Merah adalah Ungu.',
  },
  {
    id: 8,
    topic: 'Solusi Bahan Lukis Murah',
    question: 'Berdasarkan pendekatan STEM, bagaimana cara paling hemat dan efektif untuk membuat diagram 6 warna lengkap di kelas VII?',
    options: [
      'Membeli 12 botol cat warna jadi agar tidak perlu mencampur',
      'Menggunakan hanya 3 bahan warna primer murah (atau pewarna alami) lalu mencampurnya dengan rasio 1:1',
      'Menggunakan pensil hitam saja tanpa pigmen warna',
      'Membeli cat minyak mahal khusus pelukis profesional',
    ],
    correctIndex: 1,
    explanation:
      'Dengan memahami konsep warna primer dan rasio 1:1, kita cukup menyediakan 3 warna dasar yang murah untuk menciptakan seluruh 6 warna (3 primer + 3 sekunder) secara mandiri dan hemat.',
  },
];
