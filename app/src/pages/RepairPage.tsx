import { useState } from 'react';
import { Wrench, Check, Loader2, Clock, Shield, Award, MessageSquare } from 'lucide-react';

const repairServices = [
  {
    icon: Clock,
    title: 'Quick Service',
    description: 'Most repairs completed within 2-4 weeks'
  },
  {
    icon: Shield,
    title: 'Genuine Parts',
    description: 'We use only authentic manufacturer parts'
  },
  {
    icon: Award,
    title: 'Certified Experts',
    description: 'Our watchmakers are factory-trained'
  }
];

const commonIssues = [
  'Battery Replacement',
  'Strap/Bracelet Change',
  'Water Resistance Test',
  'Movement Service',
  'Crystal Replacement',
  'Crown Repair',
  'Dial Restoration',
  'Polishing & Refinishing'
];

export function RepairPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState('');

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
          <span className="micro-label mb-4 block">Expert Care</span>
          <h1 className="headline-lg text-[#F7F7F5] mb-4">
            WATCH <span className="gold-text">REPAIR</span>
          </h1>
          <p className="body-text max-w-xl">
            Trust your timepiece to our certified watchmakers. We provide expert repair and maintenance services for all luxury watch brands.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {repairServices.map((service, index) => (
            <div
              key={index}
              className="bg-[#141415] p-8 rounded-2xl border border-[#2A2A2B] text-center"
            >
              <div className="w-16 h-16 bg-[#C9A45C]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <service.icon className="w-7 h-7 text-[#C9A45C]" />
              </div>
              <h3 className="text-xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-[#B8B2A6]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Common Issues */}
          <div>
            <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-8">
              Services We Offer
            </h2>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              {commonIssues.map((issue, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-[#141415] rounded-lg border border-[#2A2A2B]"
                >
                  <Wrench className="w-4 h-4 text-[#C9A45C] flex-shrink-0" />
                  <span className="text-sm text-[#B8B2A6]">{issue}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#141415] p-6 rounded-2xl border border-[#2A2A2B]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#C9A45C]" />
                </div>
                <div>
                  <h3 className="text-[#F7F7F5] font-medium mb-2">Need a Quick Quote?</h3>
                  <p className="text-sm text-[#B8B2A6] mb-4">
                    Contact us on WhatsApp for an instant estimate on your repair.
                  </p>
                  <a
                    href="https://wa.me/97141234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-full text-sm font-medium hover:bg-[#128C7E] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Repair Form */}
          <div className="bg-[#141415] p-8 rounded-2xl border border-[#2A2A2B]">
            <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-6">
              Request Repair Service
            </h2>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#C9A45C] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-[#0B0B0C]" />
                </div>
                <h3 className="text-xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-2">
                  Request Received
                </h3>
                <p className="text-sm text-[#B8B2A6]">
                  We&apos;ll contact you within 24 hours with a quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="+971 4 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Watch Brand
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="e.g., Rolex, Omega, etc."
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Issue / Service Needed
                  </label>
                  <select
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] focus:outline-none focus:border-[#C9A45C] transition-colors mb-3"
                  >
                    <option value="">Select an issue (optional)</option>
                    {commonIssues.map((issue) => (
                      <option key={issue} value={issue}>{issue}</option>
                    ))}
                  </select>
                  <textarea
                    required
                    rows={3}
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors resize-none"
                    placeholder="Describe the issue in detail..."
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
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
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Wrench className="w-4 h-4" />
                      Submit Request
                    </>
                  )}
                </button>

                <p className="text-xs text-[#B8B2A6]/60 text-center">
                  By submitting, you agree to our terms of service and privacy policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
