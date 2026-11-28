import { Phone, MessageCircle, MapPin, Sparkles, CheckCircle2, ShieldCheck, Heart } from "lucide-react";
import Media from "@/components/kit/Media";

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
            Our Heritage & Hospitality
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            ABOUT SHAMIM PALACE BANQUET
          </h1>
          <p className="font-serif italic text-lg text-[#6B5C52]">
            "Where Grand Celebrations Become Beautiful Memories."
          </p>
        </div>

        {/* Hero Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Media
                src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/statement-1600.webp"
                alt="Shamim Palace Banquet Interior"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#2A1E17] text-[#FAF7F2] p-6 rounded-2xl border border-[#C5A059]/40 shadow-xl max-w-xs">
              <p className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">Owner & Management</p>
              <p className="font-serif text-2xl font-bold mt-1">Md Shamim Aktar</p>
              <p className="text-xs text-[#D1C4B8] mt-1">Directing excellence & personalized hospitality</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl font-bold leading-tight">
              An Elegant Destination for Life's Most Treasured Moments
            </h2>

            <p className="text-base sm:text-lg text-[#4A3B32] leading-relaxed">
              Shamim Palace Banquet is an elegant destination for weddings, receptions and special celebrations. We offer spacious event facilities, comfortable surroundings and warm hospitality. We welcome guests and families of every religion and community.
            </p>

            <p className="text-sm text-[#6B5C52] leading-relaxed">
              Located at 22 Hossain Shah Road, Mominpore, Kolkata, our multi-story palace venue features three grand banquet halls spanning the Ground Floor, First Floor (Air-Conditioned), and Second Floor (Air-Conditioned), complemented by an exclusive Dedicated Dining Hall. With a combined capacity for 800 to 1,000 guests, we are equipped to host your most ambitious wedding banquets and celebrations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8DEC8]">
              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Inclusive Atmosphere</p>
                  <p className="text-xs text-[#6B5C52]">Welcoming all communities with equal warmth and respect.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Owner Md Shamim Aktar</p>
                  <p className="text-xs text-[#6B5C52]">Hands-on management ensuring seamless event execution.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="tel:+918420466636"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B88E3E] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors"
              >
                <Phone className="w-4 h-4" /> Call +91 84204 66636
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <div className="card rounded-2xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <Sparkles className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">5-Star Aesthetic</h3>
            <p className="text-sm text-[#6B5C52]">
              Opulance, crystal lighting accents, spacious marble-touch floor layouts, and regal staircases for unforgettable entry moments.
            </p>
          </div>

          <div className="card rounded-2xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <CheckCircle2 className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">800–1,000 Capacity</h3>
            <p className="text-sm text-[#6B5C52]">
              Multi-floor venue structure ensures large gatherings remain comfortable, spacious, and effortlessly organized.
            </p>
          </div>

          <div className="card rounded-2xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <MapPin className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">Mominpore Landmark</h3>
            <p className="text-sm text-[#6B5C52]">
              Conveniently located in Mominpore at 22 Hossain Shah Road, easily accessible for guests across Kolkata and West Bengal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
