import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function LatestArrivalsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          bgWordRef.current,
          { scale: 1.06, opacity: 0 },
          { scale: 1, opacity: 0.07, ease: 'none' },
          0
        )
        .fromTo(
          labelRef.current,
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          headlineRef.current,
          { x: '10vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          ctaRef.current,
          { x: '6vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          captionRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 0.85, ease: 'none' },
          0.14
        );

      // SETTLE (30% - 70%) - hold positions

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          bgWordRef.current,
          { scale: 1, opacity: 0.07 },
          { scale: 1.08, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          headlineRef.current,
          { x: 0, opacity: 1 },
          { x: '8vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [ctaRef.current, captionRef.current],
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.75
        )
        .fromTo(
          labelRef.current,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.8
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-40"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/arrival_watch_wrist.jpg"
          alt="Watch on Wrist"
          className="w-full h-full object-cover image-warm"
        />
        <div className="absolute inset-0 bg-[#0B0B0C]/40" />
      </div>

      {/* Background Word */}
      <div
        ref={bgWordRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span className="text-[14vw] lg:text-[18vw] font-bold text-[#F7F7F5] font-['Cormorant_Garamond'] whitespace-nowrap">
          ARRIVALS
        </span>
      </div>

      {/* Content - Right Aligned */}
      <div className="relative z-10 h-full flex flex-col justify-center items-end px-6 lg:px-[6vw] text-right">
        <span
          ref={labelRef}
          className="micro-label mb-8"
        >
          Latest Arrivals
        </span>

        <h2
          ref={headlineRef}
          className="headline-lg text-[#F7F7F5] max-w-xl mb-12"
        >
          CURATED.<br />
          VERIFIED.<br />
          <span className="gold-text">READY.</span>
        </h2>

        <div ref={ctaRef}>
          <Link
            to="/collection"
            className="btn-gold inline-flex items-center gap-3 group"
          >
            View the Latest
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <p
          ref={captionRef}
          className="mt-6 text-sm text-[#B8B2A6]"
        >
          Authenticated with care.
        </p>
      </div>
    </section>
  );
}
