import { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, Check, Loader2, Instagram, Facebook } from 'lucide-react';

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24 lg:pt-32 pb-20">
      <div className="px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="micro-label mb-4 block">Get in Touch</span>
          <h1 className="headline-lg text-[#F7F7F5] mb-4">
            CONTACT <span className="gold-text">US</span>
          </h1>
          <p className="body-text max-w-xl">
            Visit our boutique or reach out to us. We&apos;re here to help you find your perfect timepiece.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-8">
              Visit the Boutique
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#C9A45C]" />
                </div>
                <div>
                  <h3 className="text-[#F7F7F5] font-medium mb-1">Address</h3>
                  <p className="text-sm text-[#B8B2A6]">123 Al Maktoum Street</p>
                  <p className="text-sm text-[#B8B2A6]">Deira, Dubai, UAE</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#C9A45C]" />
                </div>
                <div>
                  <h3 className="text-[#F7F7F5] font-medium mb-1">Phone</h3>
                  <a
                    href="tel:+97141234567"
                    className="text-sm text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
                  >
                    +971 4 123 4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#C9A45C]" />
                </div>
                <div>
                  <h3 className="text-[#F7F7F5] font-medium mb-1">Email</h3>
                  <a
                    href="mailto:info@madinawatch.com"
                    className="text-sm text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
                  >
                    info@madinawatch.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#C9A45C]" />
                </div>
                <div>
                  <h3 className="text-[#F7F7F5] font-medium mb-1">Opening Hours</h3>
                  <p className="text-sm text-[#B8B2A6]">Saturday – Thursday: 10:00 – 22:00</p>
                  <p className="text-sm text-[#B8B2A6]">Friday: Closed</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-[#F7F7F5] font-medium mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#141415] rounded-lg flex items-center justify-center text-[#B8B2A6] hover:text-[#C9A45C] hover:bg-[#C9A45C]/10 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#141415] rounded-lg flex items-center justify-center text-[#B8B2A6] hover:text-[#C9A45C] hover:bg-[#C9A45C]/10 transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/97141234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center text-white hover:bg-[#128C7E] transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#141415] p-8 rounded-2xl border border-[#2A2A2B]">
            <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-6">
              Send a Message
            </h2>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#C9A45C] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-[#0B0B0C]" />
                </div>
                <h3 className="text-xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-2">
                  Message Sent
                </h3>
                <p className="text-sm text-[#B8B2A6]">
                  We&apos;ll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="+971 4 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors resize-none"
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

        {/* Map Placeholder */}
        <div className="mt-16">
          <div className="aspect-[21/9] bg-[#141415] rounded-2xl overflow-hidden relative">
            <img
              src="/images/showroom_interior.jpg"
              alt="Our Location"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-filled inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
