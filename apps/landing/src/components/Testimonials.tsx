'use client';

import { Star } from 'lucide-react';
import { Reveal } from './Reveal';
import { TestimonialDrift, type Voice } from './TestimonialDrift';

/** Illustrative testimonials for the pre-launch landing page. */
const VOICES: Voice[] = [
  {
    quote:
      "On priait chacun de notre côté pour trouver l'amour. Dieu nous a réunis sur UnikaLove. Nous nous marions en juin.",
    name: 'Grace & Thierry',
    photo: '/photos/photo-7.webp',
    role: 'Fiancés',
    city: 'Yaoundé',
    tint: '#FDECF2',
    verified: true,
  },
  {
    quote:
      "Enfin une appli où je retrouve des chrétiens sincères. Les profils vérifiés et les valeurs partagées changent tout.",
    name: 'Sarah',
    photo: '/photos/photo-1.webp',
    role: 'Profil vérifié',
    city: 'Paris',
    tint: '#D6336C',
    verified: true,
  },
  {
    quote:
      "Trouver quelqu'un qui partage ma foi semblait impossible en diaspora. UnikaLove m'a prouvé le contraire.",
    name: 'David',
    photo: '/photos/photo-2.webp',
    role: 'Diaspora',
    city: 'Londres',
    tint: '#F5EBD6',
  },
  {
    quote:
      "L'IA comprend ce qui compte pour moi : ma dénomination, mon engagement dans l'église. Trois matchs, trois vraies conversations.",
    name: 'Ruth',
    photo: '/photos/photo-11.webp',
    role: 'Matchs par la foi',
    city: 'Atlanta',
    tint: '#E8DCF7',
    verified: true,
  },
  {
    quote:
      "Le coach IA m'aide à briser la glace avec des sujets de foi. Les conversations sont profondes dès le premier message.",
    name: 'Daniel',
    photo: '/photos/photo-13.webp',
    role: 'Coach IA',
    city: 'Abidjan',
    tint: '#FAF3EC',
    verified: true,
  },
  {
    quote:
      "On fréquentait la même dénomination sans se connaître. UnikaLove nous a présentés un mardi soir.",
    name: 'Esther & Paul',
    photo: '/photos/photo-5.webp',
    role: 'Ensemble depuis 6 mois',
    city: 'Douala',
    tint: '#A87B14',
    verified: true,
  },
  {
    quote:
      "Je me sens en sécurité dans cette communauté de croyants. La modération est réactive et bienveillante.",
    name: 'Deborah',
    photo: '/photos/photo-12.webp',
    role: 'Communauté',
    city: 'Kinshasa',
    tint: '#D9EEF5',
    verified: true,
  },
  {
    quote:
      "Cinq profils par jour, choisis selon mes valeurs chrétiennes. Qualité, pas quantité — comme Dieu le veut.",
    name: 'Samuel',
    photo: '/photos/photo-8.webp',
    role: 'Sélection du jour',
    city: 'Lagos',
    tint: '#2B2B2B',
  },
];

const STATS = [
  { value: '12 000+', label: 'chrétiens actifs' },
  { value: '3 600+', label: 'matchs bénis' },
  { value: '54', label: 'pays connectés' },
  { value: '4,8/5', label: 'note moyenne' },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-brand-soft/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand shadow-sm">
            <Star size={13} className="fill-brand-gold text-brand-gold" />
            Dieu a guidé leurs pas
          </span>
        </Reveal>
        <Reveal delay={1} className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Des histoires <span className="text-brand">bénies</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-gray-500">
            Des milliers de chrétiens célibataires se rencontrent chaque semaine sur UnikaLove,
            partout dans le monde.
          </p>
        </Reveal>
      </div>

      {/* full-bleed drifting rows */}
      <Reveal delay={2}>
        <TestimonialDrift voices={VOICES} />
      </Reveal>

      <div className="mx-auto max-w-6xl px-6">
        <Reveal delay={2}>
          <p className="mt-4 text-center text-xs text-gray-400">
            Glissez les cartes ou survolez pour ralentir.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-brand sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
