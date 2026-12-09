import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookmarkIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  ShareIcon,
} from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolid } from '@heroicons/react/24/solid';

export function formatHaditsTeks(h) {
  const sumber = (h.sumber || []).join(', ');
  return [
    h.arab,
    '',
    `"${h.terjemah}"`,
    '',
    [h.perawi && `Diriwayatkan dari ${h.perawi}`, sumber && `(${sumber})`]
      .filter(Boolean)
      .join(' '),
  ].join('\n');
}

const derajatWarna = (derajat = '') =>
  derajat.toLowerCase().startsWith('shahih')
    ? 'bg-emerald-100 text-emerald-800'
    : 'bg-amber-100 text-amber-800';

export default function HadithCard({
  hadits,
  tersimpan = false,
  onToggleSimpan,
  ukuranArab = 28,
  tampilArab = true,
  tampilTerjemah = true,
}) {
  const [tersalin, setTersalin] = useState(false);

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(formatHaditsTeks(hadits));
      setTersalin(true);
      setTimeout(() => setTersalin(false), 1500);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  const bagikan = async () => {
    const text = formatHaditsTeks(hadits);
    if (navigator.share) {
      try {
        await navigator.share({ title: hadits.judul || 'Hadits', text });
      } catch {
        /* dibatalkan pengguna */
      }
    } else {
      salin();
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="bg-white rounded-2xl shadow-sm ring-1 ring-emerald-900/5 p-5 sm:p-6"
      data-testid="hadith-card"
    >
      <header className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          {hadits.judul && (
            <h3 className="text-lg font-semibold text-emerald-900">{hadits.judul}</h3>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-1 text-xs">
            {hadits.kitab && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                {hadits.kitab} · No. {hadits.nomor}
              </span>
            )}
            {hadits.tema && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                {hadits.tema}
              </span>
            )}
            {hadits.derajat && (
              <span className={`px-2 py-0.5 rounded-full ${derajatWarna(hadits.derajat)}`}>
                {hadits.derajat}
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 gap-1 text-emerald-700">
          <button
            type="button"
            onClick={() => onToggleSimpan?.(hadits)}
            className="p-2 rounded-lg hover:bg-emerald-50"
            aria-label={tersimpan ? 'Hapus dari simpanan' : 'Simpan hadits'}
            aria-pressed={tersimpan}
          >
            {tersimpan ? <BookmarkSolid className="h-5 w-5" /> : <BookmarkIcon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={salin}
            className="p-2 rounded-lg hover:bg-emerald-50"
            aria-label="Salin hadits"
          >
            {tersalin ? <CheckIcon className="h-5 w-5" /> : <ClipboardDocumentIcon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={bagikan}
            className="p-2 rounded-lg hover:bg-emerald-50"
            aria-label="Bagikan hadits"
          >
            <ShareIcon className="h-5 w-5" />
          </button>
        </div>
      </header>

      {tampilArab && (
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-neutral-900 leading-loose text-right mb-4"
          style={{ fontSize: `${ukuranArab}px` }}
        >
          {hadits.arab}
        </p>
      )}

      {tampilTerjemah && (
        <p className="text-neutral-700 leading-relaxed">{hadits.terjemah}</p>
      )}

      {(hadits.perawi || hadits.sumber?.length) && (
        <footer className="mt-4 pt-3 border-t border-neutral-100 text-sm text-neutral-500">
          {hadits.perawi && (
            <span>
              Diriwayatkan dari <span className="font-medium text-neutral-700">{hadits.perawi}</span>.{' '}
            </span>
          )}
          {!hadits.kitab && hadits.sumber?.length > 0 && <span>{hadits.sumber.join('; ')}.</span>}
          {hadits.potongan && <span className="italic"> (Potongan hadits)</span>}
        </footer>
      )}
    </motion.article>
  );
}
