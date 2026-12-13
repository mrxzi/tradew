import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { BRAND_FULL_NAME, BRAND_NAME } from '../data/landingData';
import { BrandLogo } from './Navbar';
import TradingViewWidget from './TradingViewWidget';

export default function AuthModal({ mode, onClose }) {
  const [activeMode, setActiveMode] = useState(mode || 'signup');
  const [submitted, setSubmitted] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (mode) {
      setActiveMode(mode);
      setSubmitted(false);
      setErrorMsg('');
    }
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isSignup = activeMode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (isSignup) {
      if (password.length < 10 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
        setErrorMsg('Password minimal 10 karakter serta mengandung huruf dan angka.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Konfirmasi password tidak cocok.');
        return;
      }
      if (!agreed) {
        setErrorMsg('Harap setujui Syarat Ketentuan serta Kebijakan Privasi.');
        return;
      }
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] h-dvh w-full overflow-y-auto bg-[#020306] lg:overflow-hidden"
      role="dialog"
      aria-modal="true"
    >
      <div className="grid min-h-full w-full grid-cols-1 lg:h-dvh lg:grid-cols-12 lg:overflow-hidden">
        {/* LEFT PANEL: Clean Minimalist Auth Form (fits inside 1 screen on desktop) */}
        <div className="relative flex flex-col justify-center bg-[#020306] px-5 py-8 sm:px-10 lg:col-span-5 lg:h-dvh lg:px-12 lg:py-6">
          <div className="animate-modal-pop mx-auto w-full max-w-[360px]">
            <div className="text-center">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-80 cursor-pointer"
                title="Kembali ke beranda"
              >
                <BrandLogo className="h-5 w-auto" />
                <span className="text-lg font-extrabold tracking-tight text-white">
                  {BRAND_NAME}
                </span>
              </button>

              <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {isSignup ? 'Daftar Akun' : 'Masuk Akun'}
              </h2>
              <p className="mt-1 text-[11px] text-[#94A3B8]">
                {isSignup
                  ? `Buat akun untuk mulai mengakses riset & modul di ${BRAND_FULL_NAME} (${BRAND_NAME})`
                  : `Masuk ke portal member & komunitas ${BRAND_FULL_NAME} (${BRAND_NAME})`}
              </p>
            </div>

            {!submitted ? (
              <>
                <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
                  {isSignup && (
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Masukkan nama lengkap kamu"
                        className="input-glossy-dark w-full rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Masukkan alamat email"
                      className="input-glossy-dark w-full rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>

                  {isSignup && (
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                        No Telpon (WhatsApp)
                      </label>
                      <div className="input-glossy-dark flex items-center overflow-hidden rounded-xl">
                        <span className="flex shrink-0 items-center gap-1.5 border-r border-white/10 px-3 py-2 font-mono text-xs text-slate-200">
                          <span className="text-[11px]">ID</span>
                          <span>+62</span>
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Masukkan nomor WhatsApp kamu"
                          className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={isSignup ? 'Buat password akun kamu' : 'Masukkan password kamu'}
                        className="input-glossy-dark w-full rounded-xl px-3.5 py-2 pr-10 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                        aria-label="Lihat password"
                      >
                        {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {isSignup && (
                      <p className="mt-1 text-[10px] leading-snug text-[#94A3B8]">
                        Minimal 10 karakter, berisi huruf dan angka.
                      </p>
                    )}
                  </div>

                  {isSignup && (
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPass ? 'text' : 'password'}
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Konfirmasi password akun kamu"
                          className="input-glossy-dark w-full rounded-xl px-3.5 py-2 pr-10 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPass(!showConfirmPass)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                          aria-label="Lihat konfirmasi password"
                        >
                          {showConfirmPass ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {isSignup && (
                    <label className="flex items-start gap-2 pt-0.5 text-[10px] leading-snug text-[#94A3B8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-3.5 w-3.5 rounded border-white/20 bg-[#0A0D14] accent-[#2563EB]"
                      />
                      <span>
                        Saya setuju dengan{' '}
                        <span className="underline text-slate-200">Syarat Ketentuan</span> serta{' '}
                        <span className="underline text-slate-200">Kebijakan Privasi</span> dari{' '}
                        {BRAND_NAME}
                      </span>
                    </label>
                  )}

                  {errorMsg && (
                    <p className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-[11px] text-rose-300">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-blue-glossy mt-1 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold cursor-pointer"
                  >
                    {isSignup ? 'Daftar' : 'Masuk Sekarang'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <p className="mt-3.5 text-center text-xs text-[#94A3B8]">
                  {isSignup ? 'Sudah Punya Akun? ' : 'Belum Punya Akun? '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setActiveMode(isSignup ? 'login' : 'signup');
                    }}
                    className="font-semibold text-blue-400 underline hover:text-blue-300 cursor-pointer"
                  >
                    {isSignup ? 'Login di sini' : 'Daftar di sini'}
                  </button>
                </p>
              </>
            ) : (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-[#00E676]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="mt-4 text-lg font-extrabold text-white">
                  {isSignup ? `Akun ${BRAND_FULL_NAME} Berhasil Dibuat!` : 'Berhasil Masuk!'}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {isSignup
                    ? `Selamat datang ${fullName || 'Trader'}! Akses portal riset & undangan Discord telah disiapkan untuk ${email}.`
                    : `Sesi login aman aktif untuk ${email}.`}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-blue-glossy mt-6 rounded-xl px-6 py-2.5 text-xs font-bold cursor-pointer"
                >
                  Masuk ke Halaman Utama
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: TradingView BTCUSDT Symbol Info Widget */}
        <div className="relative hidden overflow-hidden border-l border-white/[0.07] bg-[#020409] p-6 lg:col-span-7 lg:flex lg:h-dvh lg:items-center lg:justify-center lg:p-10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(37, 99, 235, 0.2) 0%, rgba(2, 4, 9, 0.94) 74%)',
            }}
          />

          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#131722] p-4 shadow-[0_24px_80px_rgba(37,99,235,0.2)]">
            <TradingViewWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
