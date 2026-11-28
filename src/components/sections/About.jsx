// About.jsx — bio, photo, quick facts, ScrollReveal animation
import { MapPin, Briefcase, Globe, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import content from '../../data/content';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../reactbits/ScrollReveal';
import Lanyard from '../Lanyard';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const { about } = content;

const FACT_ICONS = { Location: MapPin, Focus: Briefcase, Availability: Globe, Languages: BookOpen };

export default function About() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="about" className="bg-surface">
      <div className="grid lg:grid-cols-5 gap-12 items-start">
        {/* Bio — 3 columns */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          <SectionHeading id="about" label="Who I am" title="About Me" />
          {about.bio.map((para, i) => (
            <ScrollReveal key={i} delay={i * 80} direction="up" reducedMotion={reduced}>
              <p className="text-base text-ink-muted leading-relaxed">{para}</p>
            </ScrollReveal>
          ))}
          <div className="flex flex-col gap-6 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/poem-book"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3
                text-base font-semibold text-white transition-colors hover:bg-accent/90"
            >
              <BookOpen size={20} strokeWidth={1.75} aria-hidden />
              Read my book
            </Link>

            <ul className="grid grid-cols-2 gap-x-7 gap-y-4" role="list">
              {about.quickFacts.map(({ label, value }) => {
                const Icon = FACT_ICONS[label] || MapPin;
                return (
                  <li key={label} className="flex items-start gap-2.5">
                    <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    <div>
                      <span className="text-sm font-semibold uppercase tracking-wide text-ink-muted">{label}</span>
                      <p className="text-base text-ink">{value}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right column — photo + quick facts */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Interactive profile badge */}
          <ScrollReveal direction="left" delay={120} reducedMotion={reduced}>
            <div
              className="h-[26rem] w-full max-w-sm mx-auto lg:mt-7"
              aria-label="Interactive profile lanyard"
            >
              <Lanyard
                frontImage={about.photo}
                backImage="/images/gklogo.jpg"
                imageFit="contain"
                cardColor="#1C1C1A"
                strapColor="#E07A42"
                size={0.7}
                interactive={!reduced}
                intro={!reduced}
                className="h-full w-full"
              />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </SectionWrapper>
  );
}
