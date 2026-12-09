import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import HadithCard from './HadithCard';
import { fetchDaftarKitab, fetchHaditsRange, fetchHaditsNomor } from '../api/hadithApi';

export const PER_HALAMAN = 10;

function Status({ loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="flex justify-center py-12 text-emerald-700" role="status">
        <ArrowPathIcon className="h-6 w-6 animate-spin mr-2" /> Memuat…
      </div>
    );
  }
  if (error) {
    return (
      <div className="bg-rose-50 text-rose-700 rounded-xl p-4 text-sm" role="alert">
        <p className="font-medium">Tidak dapat memuat data.</p>
        <p className="mt-1">{error}. Periksa koneksi internet Anda.</p>
        {onRetry && (
          <button onClick={onRetry} className="mt-3 px-3 py-1.5 rounded-lg bg-rose-600 text-white">
            Coba lagi
          </button>
        )}
      </div>
    );
  }
  return null;
}

export default function KitabView({ cardProps }) {
  const [daftar, setDaftar] = useState([]);
  const [loadingDaftar, setLoadingDaftar] = useState(true);
  const [errorDaftar, setErrorDaftar] = useState(null);

  const [kitab, setKitab] = useState(null);
  const [halaman, setHalaman] = useState(1);
  const [hadits, setHadits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [nomorCari, setNomorCari] = useState('');

  const muatDaftar = useCallback(() => {
    const ctrl = new AbortController();
    setLoadingDaftar(true);
    setErrorDaftar(null);
    fetchDaftarKitab(ctrl.signal)
      .then(setDaftar)
      .catch((e) => e.name !== 'AbortError' && setErrorDaftar(e.message))
      .finally(() => setLoadingDaftar(false));
    return () => ctrl.abort();
  }, []);

  useEffect(() => muatDaftar(), [muatDaftar]);

  const muatHalaman = useCallback(() => {
    if (!kitab) return undefined;
    const ctrl = new AbortController();
    const dari = (halaman - 1) * PER_HALAMAN + 1;
    const sampai = Math.min(halaman * PER_HALAMAN, kitab.jumlah);
    setLoading(true);
    setError(null);
    fetchHaditsRange(kitab.id, dari, sampai, ctrl.signal)
      .then((res) => setHadits(res.hadits))
      .catch((e) => e.name !== 'AbortError' && setError(e.message))
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [kitab, halaman]);

  useEffect(() => muatHalaman(), [muatHalaman]);

  const totalHalaman = kitab ? Math.max(1, Math.ceil(kitab.jumlah / PER_HALAMAN)) : 1;

  const keNomor = async (e) => {
    e.preventDefault();
    const n = parseInt(nomorCari, 10);
    if (!kitab || !n || n < 1 || n > kitab.jumlah) {
      setError(`Nomor harus antara 1 dan ${kitab?.jumlah}`);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const h = await fetchHaditsNomor(kitab.id, n);
      setHadits([h]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!kitab) {
    return (
      <section>
        <p className="text-sm text-neutral-500 mb-4">
          Jelajahi 9 kitab hadits (Kutubut Tis'ah) lengkap dengan teks Arab dan terjemahan Bahasa
          Indonesia. Membutuhkan koneksi internet.
        </p>
        <Status loading={loadingDaftar} error={errorDaftar} onRetry={muatDaftar} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((k) => (
            <button
              key={k.id}
              onClick={() => {
                setKitab(k);
                setHalaman(1);
                setHadits([]);
                setNomorCari('');
              }}
              className="text-left bg-white rounded-2xl p-5 ring-1 ring-emerald-900/5 shadow-sm hover:ring-emerald-500 transition"
            >
              <p className="font-semibold text-emerald-900">{k.nama}</p>
              <p className="text-sm text-neutral-500">{k.jumlah.toLocaleString('id-ID')} hadits</p>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <button
          onClick={() => {
            setKitab(null);
            setError(null);
          }}
          className="flex items-center gap-1 text-emerald-700 hover:underline"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Semua kitab
        </button>
        <h2 className="text-xl font-semibold text-emerald-900">{kitab.nama}</h2>
        <form onSubmit={keNomor} className="flex gap-2 ml-auto">
          <input
            type="number"
            min="1"
            max={kitab.jumlah}
            value={nomorCari}
            onChange={(e) => setNomorCari(e.target.value)}
            placeholder={`No. 1–${kitab.jumlah}`}
            aria-label="Nomor hadits"
            className="w-32 px-3 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button className="px-3 py-2 rounded-lg bg-emerald-600 text-white">Buka</button>
        </form>
      </div>

      <Status loading={loading} error={error} onRetry={error ? muatHalaman : undefined} />

      {!loading && (
        <div className="space-y-4">
          {hadits.map((h) => (
            <HadithCard key={h.id} hadits={h} {...cardProps(h)} />
          ))}
        </div>
      )}

      <nav className="flex items-center justify-center gap-3 mt-6" aria-label="Halaman">
        <button
          onClick={() => setHalaman((p) => Math.max(1, p - 1))}
          disabled={halaman <= 1 || loading}
          className="p-2 rounded-lg bg-white ring-1 ring-neutral-200 disabled:opacity-40"
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="text-sm text-neutral-600">
          Halaman {halaman} dari {totalHalaman.toLocaleString('id-ID')}
        </span>
        <button
          onClick={() => setHalaman((p) => Math.min(totalHalaman, p + 1))}
          disabled={halaman >= totalHalaman || loading}
          className="p-2 rounded-lg bg-white ring-1 ring-neutral-200 disabled:opacity-40"
          aria-label="Halaman berikutnya"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </nav>
    </section>
  );
}
