import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  HomeIcon,
  SparklesIcon,
  BookOpenIcon,
  BookmarkIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';
import HadithCard from './HadithCard';
import KitabView from './KitabView';
import useLocalStorage from '../hooks/useLocalStorage';
import hadithPilihan, { TEMA, getHaditsHarian, cariHadits } from '../data/hadithPilihan';

const TABS = [
  { id: 'beranda', label: 'Beranda', icon: HomeIcon },
  { id: 'pilihan', label: 'Pilihan', icon: SparklesIcon },
  { id: 'kitab', label: 'Kitab', icon: BookOpenIcon },
  { id: 'tersimpan', label: 'Tersimpan', icon: BookmarkIcon },
];

function Pengaturan({ pengaturan, setPengaturan }) {
  const ubah = (k, v) => setPengaturan((p) => ({ ...p, [k]: v }));
  return (
    <div className="bg-white rounded-2xl p-4 ring-1 ring-emerald-900/5 shadow-sm mb-6 grid gap-4 sm:grid-cols-3 text-sm">
      <label className="flex flex-col gap-1">
        <span className="text-neutral-600">Ukuran teks Arab: {pengaturan.ukuranArab}px</span>
        <input
          type="range"
          min="18"
          max="44"
          value={pengaturan.ukuranArab}
          onChange={(e) => ubah('ukuranArab', Number(e.target.value))}
          className="accent-emerald-600"
        />
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={pengaturan.tampilArab}
          onChange={(e) => ubah('tampilArab', e.target.checked)}
          className="accent-emerald-600 h-4 w-4"
        />
        Tampilkan teks Arab
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={pengaturan.tampilTerjemah}
          onChange={(e) => ubah('tampilTerjemah', e.target.checked)}
          className="accent-emerald-600 h-4 w-4"
        />
        Tampilkan terjemahan
      </label>
    </div>
  );
}

function Kosong({ children }) {
  return <p className="text-center text-neutral-500 py-12">{children}</p>;
}

export default function HadithApp() {
  const [tab, setTab] = useState('beranda');
  const [tersimpan, setTersimpan] = useLocalStorage('hadits:tersimpan', []);
  const [pengaturan, setPengaturan] = useLocalStorage('hadits:pengaturan', {
    ukuranArab: 28,
    tampilArab: true,
    tampilTerjemah: true,
  });
  const [bukaPengaturan, setBukaPengaturan] = useState(false);
  const [query, setQuery] = useState('');
  const [tema, setTema] = useState('Semua');
  const [acak, setAcak] = useState(null);

  const harian = useMemo(() => getHaditsHarian(), []);
  const tersimpanIds = useMemo(() => new Set(tersimpan.map((h) => h.id)), [tersimpan]);

  const toggleSimpan = (h) =>
    setTersimpan((list) =>
      list.some((x) => x.id === h.id) ? list.filter((x) => x.id !== h.id) : [h, ...list]
    );

  const cardProps = (h) => ({
    tersimpan: tersimpanIds.has(h.id),
    onToggleSimpan: toggleSimpan,
    ...pengaturan,
  });

  const hasilPilihan = useMemo(() => {
    const byTema = tema === 'Semua' ? hadithPilihan : hadithPilihan.filter((h) => h.tema === tema);
    return cariHadits(byTema, query);
  }, [tema, query]);

  const hasilTersimpan = useMemo(() => cariHadits(tersimpan, query), [tersimpan, query]);

  const haditsAcak = () => {
    const pool = hadithPilihan.filter((h) => h.id !== (acak || harian).id);
    setAcak(pool[Math.floor(Math.random() * pool.length)]);
  };

  const gantiTab = (id) => {
    setTab(id);
    setQuery('');
  };

  const kotakCari = (
    <div className="relative mb-4">
      <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari kata, perawi, atau teks Arab…"
        aria-label="Cari hadits"
        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-amber-50/40 pb-24 sm:pb-12" data-testid="hadith-app">
      <header className="bg-emerald-800 text-white">
        <div className="max-w-3xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <p className="font-arabic text-2xl leading-none mb-1" lang="ar">الحديث</p>
            <h1 className="text-2xl font-bold tracking-tight">Hadits Harian</h1>
            <p className="text-emerald-100 text-sm">Membaca dan merenungi sabda Rasulullah ﷺ</p>
          </div>
          <button
            onClick={() => setBukaPengaturan((v) => !v)}
            className="p-2 rounded-lg hover:bg-emerald-700"
            aria-label="Pengaturan tampilan"
            aria-expanded={bukaPengaturan}
          >
            <AdjustmentsHorizontalIcon className="h-6 w-6" />
          </button>
        </div>
        <nav className="hidden sm:block max-w-3xl mx-auto px-4">
          <ul className="flex gap-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  onClick={() => gantiTab(id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-sm font-medium ${
                    tab === id ? 'bg-emerald-50 text-emerald-900' : 'text-emerald-100 hover:bg-emerald-700'
                  }`}
                  aria-current={tab === id ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4" /> {label}
                  {id === 'tersimpan' && tersimpan.length > 0 && (
                    <span className="text-xs bg-amber-400 text-emerald-950 rounded-full px-1.5">
                      {tersimpan.length}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {bukaPengaturan && <Pengaturan pengaturan={pengaturan} setPengaturan={setPengaturan} />}

        {tab === 'beranda' && (
          <section className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-emerald-900">
                  {acak ? 'Hadits Acak' : 'Hadits Hari Ini'}
                </h2>
                <button
                  onClick={haditsAcak}
                  className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <ArrowPathIcon className="h-4 w-4" /> Hadits lain
                </button>
              </div>
              <AnimatePresence mode="wait">
                <HadithCard key={(acak || harian).id} hadits={acak || harian} {...cardProps(acak || harian)} />
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                ['Hadits pilihan', hadithPilihan.length, 'pilihan'],
                ['Kitab', 9, 'kitab'],
                ['Tersimpan', tersimpan.length, 'tersimpan'],
              ].map(([label, n, to]) => (
                <button
                  key={to}
                  onClick={() => gantiTab(to)}
                  className="bg-white rounded-2xl p-4 ring-1 ring-emerald-900/5 shadow-sm hover:ring-emerald-500"
                >
                  <p className="text-2xl font-bold text-emerald-800">{n}</p>
                  <p className="text-xs text-neutral-500">{label}</p>
                </button>
              ))}
            </div>

            <p className="text-xs text-neutral-500 leading-relaxed">
              Teks dan terjemahan disajikan untuk bacaan dan pengingat. Untuk kajian mendalam,
              rujuklah kitab aslinya dan syarahnya, serta tanyakan kepada guru/ustadz yang terpercaya.
            </p>
          </section>
        )}

        {tab === 'pilihan' && (
          <section>
            {kotakCari}
            <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter tema">
              {['Semua', ...TEMA].map((t) => (
                <button
                  key={t}
                  onClick={() => setTema(t)}
                  aria-pressed={tema === t}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    tema === t
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              <AnimatePresence>
                {hasilPilihan.map((h) => (
                  <HadithCard key={h.id} hadits={h} {...cardProps(h)} />
                ))}
              </AnimatePresence>
              {hasilPilihan.length === 0 && <Kosong>Tidak ada hadits yang cocok.</Kosong>}
            </div>
          </section>
        )}

        {tab === 'kitab' && <KitabView cardProps={cardProps} />}

        {tab === 'tersimpan' && (
          <section>
            {tersimpan.length > 0 && kotakCari}
            <div className="space-y-4">
              <AnimatePresence>
                {hasilTersimpan.map((h) => (
                  <HadithCard key={h.id} hadits={h} {...cardProps(h)} />
                ))}
              </AnimatePresence>
              {tersimpan.length === 0 && (
                <Kosong>Belum ada hadits tersimpan. Ketuk ikon penanda untuk menyimpan.</Kosong>
              )}
              {tersimpan.length > 0 && hasilTersimpan.length === 0 && (
                <Kosong>Tidak ada hadits yang cocok.</Kosong>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Navigasi bawah untuk layar kecil */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 bg-white border-t border-neutral-200">
        <ul className="grid grid-cols-4">
          {TABS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                onClick={() => gantiTab(id)}
                className={`w-full flex flex-col items-center py-2 text-xs ${
                  tab === id ? 'text-emerald-700' : 'text-neutral-500'
                }`}
                aria-current={tab === id ? 'page' : undefined}
              >
                <Icon className="h-6 w-6" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
