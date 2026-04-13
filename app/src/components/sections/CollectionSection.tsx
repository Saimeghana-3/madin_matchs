import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function CollectionSection() {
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
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 0.08, ease: 'none' },
          0
        )
        .fromTo(
          labelRef.current,
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          headlineRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          ctaRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          captionRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 0.85, ease: 'none' },
          0.14
        );

      // SETTLE (30% - 70%) - hold positions

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          bgWordRef.current,
          { scale: 1, opacity: 0.08 },
          { scale: 1.12, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          headlineRef.current,
          { y: 0, opacity: 1 },
          { y: -40, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [ctaRef.current, captionRef.current],
          { y: 0, opacity: 1 },
          { y: -24, opacity: 0, ease: 'power2.in' },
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
      className="relative w-full h-screen overflow-hidden z-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/showroom_interior.jpg"
          alt="Showroom Interior"
          className="w-full h-full object-cover image-warm"
        />
        <div className="absolute inset-0 bg-[#0B0B0C]/40" />
      </div>

      {/* Background Word */}
      <div
        ref={bgWordRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span className="text-[18vw] lg:text-[22vw] font-bold text-[#F7F7F5] font-['Cormorant_Garamond'] whitespace-nowrap">
          COLLECTION
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <span
          ref={labelRef}
          className="micro-label mb-8"
        >
          The Collection
        </span>

        <h2
          ref={headlineRef}
          className="headline-lg text-[#F7F7F5] max-w-4xl mb-12"
        >
          A SHOWROOM BUILT ON DETAIL
        </h2>

        <div ref={ctaRef}>
          <Link
            to="/collection"
            className="btn-gold inline-flex items-center gap-3 group"
          >
            Book a Private Viewing
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <p
          ref={captionRef}
          className="mt-6 text-sm text-[#B8B2A6]"
        >
          By appointment. Tailored to your taste.
        </p>
      </div>
    </section>
  );
}
