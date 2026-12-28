import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, KeyRound, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { SalonLogo } from '../../components/UI/SalonLogo';

interface AdminLoginPageProps {
  onSuccess: () => void;
  onBackToSite: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  onSuccess,
  onBackToSite,
}) => {
  const [email, setEmail] = useState('owner@smartsalon.demo');
  const [password, setPassword] = useState('••••••••••••');

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#111315] via-[#1B1817] to-[#111315] px-4 py-10">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#C6A66B]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#8B7355]/16 blur-[120px]" />

      <div className="mb-6 w-full max-w-md">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#F4EBDD]/80 transition hover:text-[#C6A66B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Customer Website
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-surface w-full max-w-md rounded-3xl p-7 shadow-2xl sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <SalonLogo size="lg" />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#C6A66B]/40 bg-[#111315]/75 px-3 py-1 text-[11px] font-semibold text-[#C6A66B]">
            <Sparkles className="h-3.5 w-3.5" />
            Frontend UI Prototype — Demo Access
          </span>
          <h1 className="font-display mt-3 text-2xl font-bold text-[#F4EBDD]">
            Salon Owner Portal
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#F4EBDD]/75">
            Preview how you will manage live crowd status, daily counts, haircut styles, and
            gallery photos. No real authentication is required in Phase 1.
          </p>
        </div>

        <form onSubmit={handleDemoSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/80">
              Demo Owner Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C6A66B]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 py-3 pl-10 pr-4 text-sm text-[#F4EBDD] outline-none transition focus:border-[#C6A66B]"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/80">
              Demo Passcode
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C6A66B]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 py-3 pl-10 pr-4 text-sm text-[#F4EBDD] outline-none transition focus:border-[#C6A66B]"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="gold-gradient-btn mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-[0_10px_28px_rgba(198,166,107,0.2)] transition active:scale-[0.98]"
          >
            <ShieldCheck className="h-4 w-4" />
            Enter Demo Dashboard
          </button>

          <button
            type="button"
            onClick={onSuccess}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#8B7355]/45 bg-[#111315]/75 px-5 py-3 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:text-[#C6A66B]"
          >
            <KeyRound className="h-3.5 w-3.5 text-[#C6A66B]" />
            Quick Instant Demo Access
          </button>
        </form>
      </motion.div>
    </div>
  );
};
