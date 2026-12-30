'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Logo } from './Logo';

const APP = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

const WORDS = ["L'amour", 'selon', 'le', 'cœur', 'de', 'Dieu'];

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // React leaves `muted` out of the server HTML, and mobile browsers refuse to autoplay a video
  // that isn't muted; Low Power Mode blocks autoplay outright. Mute in code, then retry on the first gesture.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();
    const events = ['touchstart', 'click', 'scroll', 'keydown'] as const;
    const onGesture = () => {
      tryPlay();
      events.forEach((e) => window.removeEventListener(e, onGesture));
    };
    events.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, onGesture));
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        src="/hero.mp4"
        poster="/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-6 pb-16 pt-32 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <Logo size={64} onDark />
          </motion.div>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {WORDS.map((w, i) => (
              <motion.span
                key={i}
                className={`mr-3 inline-block ${i >= 1 ? 'text-brand' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-5 max-w-md text-lg text-white/80"
          >
            Rencontrez des chrétiens sincères et construisez une histoire bénie. Le dating
            repensé pour les croyants du monde entier, propulsé par l&apos;IA.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm rounded-3xl bg-white/95 p-7 shadow-2xl backdrop-blur"
        >
          <h2 className="text-center text-lg font-bold text-brand">Trouvez l&apos;amour en Christ</h2>
          <p className="mb-5 text-center text-sm text-gray-500">Rejoignez la communauté — c&apos;est gratuit</p>
          <div className="space-y-2.5">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`${APP}/register`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30"
            >
              <Mail size={16} /> S&apos;inscrire avec e-mail
            </motion.a>
          </div>
          <p className="mt-4 text-center text-sm text-gray-500">
            Déjà un compte ?{' '}
            <a href={`${APP}/login`} className="font-semibold text-brand">
              Se connecter
            </a>
          </p>
        </motion.div>
      </div>

      <motion.a
        href="#features"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Défiler"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
