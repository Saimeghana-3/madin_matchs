import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Loader2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section animation (not pinned)
      gsap.fromTo(
        imageRef.current,
        { x: '-8vw', opacity: 0, scale: 1.04 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo(
        contentRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F4F1EA] overflow-hidden z-60"
    >
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Image */}
        <div
          ref={imageRef}
          className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative"
        >
          <img
            src="/images/booking_hand_watch.jpg"
            alt="Watch Adjustment"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div
          ref={contentRef}
          className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-16 py-16 lg:py-24"
        >
          <span className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-medium mb-6">
            Exclusive Access
          </span>

          <h2 className="text-[clamp(34px,3.6vw,56px)] leading-[1.0] font-semibold font-['Cormorant_Garamond'] text-[#3A3530] mb-6">
            REQUEST A PRIVATE<br />VIEWING
          </h2>

          <p className="text-sm leading-[1.6] text-[#6B6559] mb-10 max-w-md">
            Choose a time that works for you. Our team will prepare a selection 
            based on your preferences.
          </p>

          {isSubmitted ? (
            <div className="bg-[#C9A45C]/10 border border-[#C9A45C]/30 rounded-lg p-8 text-center">
              <div className="w-12 h-12 bg-[#C9A45C] rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold font-['Cormorant_Garamond'] text-[#3A3530] mb-2">
                Request Received
              </h3>
              <p className="text-sm text-[#6B6559]">
                We&apos;ll confirm within 24 hours.
              </p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B6559] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white border border-[#D4CFC4] rounded-lg text-[#3A3530] placeholder-[#A9A396] focus:outline-none focus:border-[#C9A45C] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B6559] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white border border-[#D4CFC4] rounded-lg text-[#3A3530] placeholder-[#A9A396] focus:outline-none focus:border-[#C9A45C] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B6559] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-white border border-[#D4CFC4] rounded-lg text-[#3A3530] placeholder-[#A9A396] focus:outline-none focus:border-[#C9A45C] transition-colors"
                  placeholder="+971 4 123 4567"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#C9A45C] text-[#0B0B0C] rounded-full font-medium tracking-wider text-sm uppercase hover:bg-[#D4B76A] transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Confirm Request'
                )}
              </button>

              <p className="text-xs text-[#A9A396] text-center">
                We&apos;ll confirm within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
