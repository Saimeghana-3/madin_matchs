import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRefs = useRef<HTMLDivElement[]>([]);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });

      loadTl
        .fromTo(
          imageRef.current,
          { x: '-12vw', opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
        )
        .fromTo(
          labelRef.current,
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          headlineRefs.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          [bodyRef.current, ctaRef.current],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: 'power2.out', transformOrigin: 'left' },
          '-=0.4'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set(imageRef.current, { x: 0, opacity: 1 });
            gsap.set(headlineRefs.current, { x: 0, opacity: 1 });
            gsap.set([bodyRef.current, ctaRef.current], { y: 0, opacity: 1 });
            gsap.set(ruleRef.current, { scaleX: 1 });
          }
        }
      });

      // Exit animations (70% - 100%)
      scrollTl
        .fromTo(
          imageRef.current,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          headlineRefs.current,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.7
        )
        .fromTo(
          [bodyRef.current, ctaRef.current],
          { y: 0, opacity: 1 },
          { y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.75
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 1 },
          { scaleX: 0, ease: 'power2.in', transformOrigin: 'left' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const addToHeadlineRefs = (el: HTMLDivElement | null) => {
    if (el && !headlineRefs.current.includes(el)) {
      headlineRefs.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#0B0B0C] overflow-hidden z-10"
    >
      {/* Left Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-full lg:w-[52vw] h-full"
      >
        <img
          src="/images/hero_watch.jpg"
          alt="Luxury Watch"
          className="w-full h-full object-cover image-warm"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0B0B0C] lg:block hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-transparent lg:hidden" />
      </div>

      {/* Right Content Panel */}
      <div className="absolute inset-0 lg:left-[52vw] lg:w-[48vw] flex flex-col justify-center px-6 lg:px-12 py-20">
        {/* Micro Label */}
        <span
          ref={labelRef}
          className="micro-label mb-8"
        >
          Madina Watch Boutique
        </span>

        {/* Headline */}
        <div className="space-y-1 mb-8">
          <div ref={addToHeadlineRefs} className="headline-xl text-[#F7F7F5]">
            TIMELESS
          </div>
          <div ref={addToHeadlineRefs} className="headline-xl text-[#F7F7F5]">
            CRAFT
          </div>
          <div ref={addToHeadlineRefs} className="headline-xl gold-text">
            MODERN
          </div>
        </div>

        {/* Body */}
        <p
          ref={bodyRef}
          className="body-text max-w-md mb-10"
        >
          Curated timepieces, expert care, and a personal appointment experience—
          crafted for those who value precision.
        </p>

        {/* CTA */}
        <div ref={ctaRef}>
          <Link
            to="/collection"
            className="btn-gold inline-flex items-center gap-3 group"
          >
            Explore the Collection
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Gold Rule */}
      <div
        ref={ruleRef}
        className="absolute left-6 lg:left-[6vw] bottom-[10vh] w-[calc(100%-48px)] lg:w-[38vw] h-px bg-[#C9A45C]/50"
      />
    </section>
  );
}
