import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { vi, beforeEach, afterEach, describe, it, expect } from 'vitest';
import HadithApp from './components/HadithApp';
import hadithPilihan, { getHaditsHarian, cariHadits, hapusHarakat } from './data/hadithPilihan';

describe('data hadits pilihan', () => {
  it('setiap hadits memiliki field wajib dan id unik', () => {
    const ids = new Set();
    for (const h of hadithPilihan) {
      expect(h.arab).toBeTruthy();
      expect(h.terjemah).toBeTruthy();
      expect(h.sumber.length).toBeGreaterThan(0);
      expect(ids.has(h.id)).toBe(false);
      ids.add(h.id);
    }
  });

  it('hadits harian konsisten untuk tanggal yang sama', () => {
    const d = new Date(2026, 11, 9, 8);
    expect(getHaditsHarian(d)).toBe(getHaditsHarian(new Date(2026, 11, 9, 22)));
  });

  it('pencarian bekerja untuk teks Indonesia dan Arab tanpa harakat', () => {
    expect(cariHadits(hadithPilihan, 'marah').map((h) => h.id)).toContain('jangan-marah');
    expect(cariHadits(hadithPilihan, hapusHarakat('لَا تَغْضَبْ')).map((h) => h.id)).toContain('jangan-marah');
    expect(cariHadits(hadithPilihan, '')).toHaveLength(hadithPilihan.length);
  });
});

describe('HadithApp', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = vi.fn(async (url) => {
      if (url.endsWith('/books')) {
        return { ok: true, json: async () => ({ data: [{ id: 'bukhari', name: 'HR. Bukhari', available: 25 }] }) };
      }
      return {
        ok: true,
        json: async () => ({
          data: {
            id: 'bukhari',
            name: 'HR. Bukhari',
            available: 25,
            hadiths: [{ number: 1, arab: 'نص', id: 'Terjemahan uji' }],
          },
        }),
      };
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it('menampilkan hadits hari ini', () => {
    render(<HadithApp />);
    expect(screen.getByText('Hadits Hari Ini')).toBeInTheDocument();
    expect(screen.getAllByTestId('hadith-card')).toHaveLength(1);
  });

  it('menyimpan hadits dan menampilkannya di tab Tersimpan', () => {
    render(<HadithApp />);
    fireEvent.click(screen.getByLabelText('Simpan hadits'));
    expect(JSON.parse(localStorage.getItem('hadits:tersimpan'))).toHaveLength(1);
    fireEvent.click(screen.getAllByText('Tersimpan')[0].closest('button'));
    expect(screen.getAllByTestId('hadith-card')).toHaveLength(1);
  });

  it('memfilter hadits pilihan berdasarkan pencarian', () => {
    render(<HadithApp />);
    fireEvent.click(screen.getAllByText('Pilihan')[0].closest('button'));
    fireEvent.change(screen.getByLabelText('Cari hadits'), { target: { value: 'senyum' } });
    const cards = screen.getAllByTestId('hadith-card');
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByText('Senyum adalah sedekah')).toBeInTheDocument();
  });

  it('memuat daftar kitab dan hadits dari API', async () => {
    render(<HadithApp />);
    fireEvent.click(screen.getAllByText('Kitab')[0].closest('button'));
    fireEvent.click(await screen.findByText('HR. Bukhari'));
    expect(await screen.findByText('Terjemahan uji')).toBeInTheDocument();
    expect(screen.getByText(/Halaman 1 dari 3/)).toBeInTheDocument();
  });

  it('menampilkan pesan galat saat API gagal', async () => {
    global.fetch = vi.fn(async () => ({ ok: false, status: 500 }));
    render(<HadithApp />);
    fireEvent.click(screen.getAllByText('Kitab')[0].closest('button'));
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 500');
  });
});
