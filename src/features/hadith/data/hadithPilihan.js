// Kumpulan hadits pilihan (tersedia offline).
// Beberapa hadits ditampilkan sebagai potongan (penggalan) dari matan yang lebih panjang;
// lihat field `potongan`. Penomoran mengikuti penomoran yang umum dipakai
// (Bukhari/Muslim: Fu'ad Abdul Baqi; Tirmidzi: Ahmad Syakir).

export const TEMA = [
  'Niat & Ikhlas',
  'Akhlak',
  'Iman',
  'Ilmu',
  'Ibadah',
  'Persaudaraan',
];

const hadithPilihan = [
  {
    id: 'niat',
    tema: 'Niat & Ikhlas',
    judul: 'Amal tergantung niat',
    arab: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    terjemah: 'Sesungguhnya amal-amal itu tergantung pada niatnya, dan sesungguhnya setiap orang hanya mendapatkan apa yang ia niatkan.',
    perawi: 'Umar bin al-Khaththab',
    sumber: ['HR. Bukhari no. 1', 'Muslim no. 1907'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'meninggalkan-yang-tidak-bermanfaat',
    tema: 'Akhlak',
    judul: 'Meninggalkan yang tidak bermanfaat',
    arab: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
    terjemah: 'Di antara tanda baiknya keislaman seseorang adalah ia meninggalkan apa yang tidak bermanfaat baginya.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Tirmidzi no. 2317'],
    derajat: 'Hasan',
  },
  {
    id: 'mencintai-saudara',
    tema: 'Persaudaraan',
    judul: 'Mencintai saudara seperti diri sendiri',
    arab: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    terjemah: 'Tidak sempurna iman salah seorang di antara kalian hingga ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri.',
    perawi: 'Anas bin Malik',
    sumber: ['HR. Bukhari no. 13', 'Muslim no. 45'],
    derajat: 'Shahih',
  },
  {
    id: 'berkata-baik-atau-diam',
    tema: 'Akhlak',
    judul: 'Berkata baik atau diam',
    arab: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    terjemah: 'Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Bukhari no. 6018', 'Muslim no. 47'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'jangan-marah',
    tema: 'Akhlak',
    judul: 'Jangan marah',
    arab: 'لَا تَغْضَبْ',
    terjemah: 'Janganlah engkau marah. (Nabi ﷺ mengulanginya beberapa kali kepada orang yang meminta nasihat.)',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Bukhari no. 6116'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'orang-kuat',
    tema: 'Akhlak',
    judul: 'Orang kuat yang sebenarnya',
    arab: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    terjemah: 'Orang yang kuat bukanlah yang pandai bergulat, tetapi orang yang kuat adalah yang mampu menguasai dirinya ketika marah.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Bukhari no. 6114', 'Muslim no. 2609'],
    derajat: 'Shahih',
  },
  {
    id: 'agama-nasihat',
    tema: 'Iman',
    judul: 'Agama adalah nasihat',
    arab: 'الدِّينُ النَّصِيحَةُ',
    terjemah: 'Agama itu adalah nasihat. (Para sahabat bertanya: untuk siapa? Beliau menjawab: untuk Allah, Kitab-Nya, Rasul-Nya, para pemimpin kaum muslimin, dan kaum muslimin pada umumnya.)',
    perawi: 'Tamim ad-Dari',
    sumber: ['HR. Muslim no. 55'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'takwa-di-mana-saja',
    tema: 'Iman',
    judul: 'Bertakwa di mana pun berada',
    arab: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    terjemah: 'Bertakwalah kepada Allah di mana pun engkau berada, iringilah keburukan dengan kebaikan niscaya kebaikan itu akan menghapusnya, dan pergaulilah manusia dengan akhlak yang baik.',
    perawi: "Abu Dzar al-Ghifari & Mu'adz bin Jabal",
    sumber: ['HR. Tirmidzi no. 1987'],
    derajat: 'Hasan Shahih (menurut at-Tirmidzi)',
  },
  {
    id: 'malu-sebagian-iman',
    tema: 'Iman',
    judul: 'Malu bagian dari iman',
    arab: 'الْحَيَاءُ مِنَ الْإِيمَانِ',
    terjemah: 'Rasa malu itu bagian dari iman.',
    perawi: 'Abdullah bin Umar',
    sumber: ['HR. Bukhari no. 24', 'Muslim no. 36'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'muslim-sejati',
    tema: 'Persaudaraan',
    judul: 'Muslim sejati',
    arab: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    terjemah: 'Seorang muslim adalah orang yang kaum muslimin lainnya selamat dari gangguan lisan dan tangannya.',
    perawi: 'Abdullah bin Amr',
    sumber: ['HR. Bukhari no. 10', 'Muslim no. 40'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'allah-melihat-hati',
    tema: 'Niat & Ikhlas',
    judul: 'Allah melihat hati dan amal',
    arab: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    terjemah: 'Sesungguhnya Allah tidak melihat kepada rupa dan harta kalian, tetapi Dia melihat kepada hati dan amal kalian.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Muslim no. 2564'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'menuntut-ilmu',
    tema: 'Ilmu',
    judul: 'Jalan menuju surga',
    arab: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    terjemah: 'Barang siapa menempuh suatu jalan untuk mencari ilmu, Allah akan mudahkan baginya dengan sebab itu jalan menuju surga.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Muslim no. 2699'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'belajar-quran',
    tema: 'Ilmu',
    judul: 'Sebaik-baik kalian',
    arab: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    terjemah: 'Sebaik-baik kalian adalah orang yang belajar Al-Qur\'an dan mengajarkannya.',
    perawi: 'Utsman bin Affan',
    sumber: ['HR. Bukhari no. 5027'],
    derajat: 'Shahih',
  },
  {
    id: 'mudahkan',
    tema: 'Ilmu',
    judul: 'Permudahlah, jangan persulit',
    arab: 'يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا',
    terjemah: 'Permudahlah dan jangan mempersulit, berilah kabar gembira dan jangan membuat orang lari.',
    perawi: 'Anas bin Malik',
    sumber: ['HR. Bukhari no. 69', 'Muslim no. 1734'],
    derajat: 'Shahih',
  },
  {
    id: 'bersuci',
    tema: 'Ibadah',
    judul: 'Bersuci separuh iman',
    arab: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
    terjemah: 'Bersuci itu separuh dari iman.',
    perawi: "Abu Malik al-Asy'ari",
    sumber: ['HR. Muslim no. 223'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'amal-kontinu',
    tema: 'Ibadah',
    judul: 'Amal yang paling dicintai Allah',
    arab: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    terjemah: 'Amalan yang paling dicintai Allah adalah yang paling kontinu (rutin) meskipun sedikit.',
    perawi: "Aisyah",
    sumber: ['HR. Bukhari no. 6464', 'Muslim no. 783'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'kalimat-baik',
    tema: 'Persaudaraan',
    judul: 'Kata yang baik adalah sedekah',
    arab: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    terjemah: 'Perkataan yang baik adalah sedekah.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Bukhari no. 2989', 'Muslim no. 1009'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'senyum',
    tema: 'Persaudaraan',
    judul: 'Senyum adalah sedekah',
    arab: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    terjemah: 'Senyummu di hadapan saudaramu adalah sedekah bagimu.',
    perawi: 'Abu Dzar al-Ghifari',
    sumber: ['HR. Tirmidzi no. 1956'],
    derajat: 'Hasan',
    potongan: true,
  },
  {
    id: 'kasih-sayang',
    tema: 'Persaudaraan',
    judul: 'Kasih sayang',
    arab: 'مَنْ لَا يَرْحَمُ لَا يُرْحَمُ',
    terjemah: 'Barang siapa tidak menyayangi, maka ia tidak akan disayangi.',
    perawi: 'Abu Hurairah',
    sumber: ['HR. Bukhari no. 5997', 'Muslim no. 2318'],
    derajat: 'Shahih',
    potongan: true,
  },
  {
    id: 'tinggalkan-keraguan',
    tema: 'Iman',
    judul: 'Tinggalkan yang meragukan',
    arab: 'دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ',
    terjemah: 'Tinggalkanlah apa yang meragukanmu menuju apa yang tidak meragukanmu.',
    perawi: 'Al-Hasan bin Ali',
    sumber: ['HR. Tirmidzi no. 2518', "An-Nasa'i no. 5711"],
    derajat: 'Shahih',
    potongan: true,
  },
];

export default hadithPilihan;

/** Hadits harian: deterministik berdasarkan tanggal sehingga sama sepanjang hari. */
export function getHaditsHarian(date = new Date(), list = hadithPilihan) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayOfYear = Math.floor((today - start) / 86400000);
  return list[(dayOfYear + date.getFullYear()) % list.length];
}

/** Hilangkan harakat agar pencarian teks Arab tidak peka terhadap tanda baca. */
export function hapusHarakat(text = '') {
  return text.replace(/[ؐ-ًؚ-ٰٟۖ-ۭ]/g, '');
}

export function cariHadits(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  const qArab = hapusHarakat(q);
  return list.filter((h) =>
    [h.judul, h.terjemah, h.perawi, h.tema, ...(h.sumber || [])]
      .join(' ')
      .toLowerCase()
      .includes(q) || hapusHarakat(h.arab).includes(qArab)
  );
}
