import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Send, Check, Loader2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftColRef.current?.children || [],
        { y: 24, opacity: 0 },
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

      gsap.fromTo(
        rightColRef.current?.children || [],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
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
      className="relative w-full bg-[#0B0B0C] py-20 lg:py-32 z-90"
    >
      {/* Gold Rule */}
      <div className="w-full h-px bg-[#C9A45C]/30 mb-16" />

      <div className="px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Contact Info */}
          <div ref={leftColRef}>
            <h2 className="text-[clamp(34px,3.6vw,56px)] leading-[1.0] font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-10">
              VISIT THE <span className="gold-text">BOUTIQUE</span>
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C9A45C] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-[#B8B2A6]">123 Al Maktoum Street</p>
                  <p className="text-sm text-[#B8B2A6]">Deira, Dubai, UAE</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#C9A45C] flex-shrink-0" />
                <a
                  href="tel:+97141234567"
                  className="text-sm text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
                >
                  +971 4 123 4567
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="w-5 h-5 text-[#C9A45C] flex-shrink-0" />
                <p className="text-sm text-[#B8B2A6]">Sat–Thu: 10:00–22:00</p>
              </div>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-3"
            >
              Get Directions
              <MapPin className="w-4 h-4" />
            </a>
          </div>

          {/* Right Column - Contact Form */}
          <div ref={rightColRef}>
            <h2 className="text-[clamp(34px,3.6vw,56px)] leading-[1.0] font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-10">
              SEND A <span className="gold-text">NOTE</span>
            </h2>

            {isSubmitted ? (
              <div className="bg-[#C9A45C]/10 border border-[#C9A45C]/30 rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-[#C9A45C] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-[#0B0B0C]" />
                </div>
                <h3 className="text-xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-2">
                  Message Sent
                </h3>
                <p className="text-sm text-[#B8B2A6]">
                  We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors resize-none"
                    placeholder="How can we help you?"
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
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
