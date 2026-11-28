import { Phone, MessageCircle, MapPin, Sparkles, ShieldCheck, Heart, Building, Crown } from "lucide-react";
import { AUTHENTIC_IMAGES } from "@/utils/authenticMedia";

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EFE6] border border-[#E8DEC8] text-[#B88E3E] text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            Hospitality & Tradition
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            ABOUT SHAMIM PALACE BANQUET
          </h1>
          <p className="font-serif italic text-xl text-[#6B5C52]">
            "Where Grand Celebrations Become Beautiful Memories."
          </p>
        </div>

        {/* Hero Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={AUTHENTIC_IMAGES[4].src}
                alt="Shamim Palace Banquet Exterior & Venue Entrance"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#2A1E17] text-[#FAF7F2] p-6 rounded-2xl border border-[#C5A059]/40 shadow-xl max-w-xs">
              <p className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">Owner</p>
              <p className="font-serif text-2xl font-bold mt-1">Md Shamim Aktar</p>
              <p className="text-xs text-[#D1C4B8] mt-1">Personal leadership & warm hospitality</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl font-bold leading-tight">
              An Elegant Destination for Life's Most Treasured Moments
            </h2>

            <p className="text-base sm:text-lg text-[#4A3B32] font-medium leading-relaxed bg-white p-6 rounded-2xl border border-[#E8DEC8] shadow-sm">
              Shamim Palace Banquet is an elegant destination for weddings, receptions and special celebrations. We offer spacious event facilities, comfortable surroundings and warm hospitality. We welcome guests and families of every religion and community.
            </p>

            <p className="text-sm text-[#6B5C52] leading-relaxed">
              Located at 22 Hossain Shah Road, Mominpore, Kolkata, our multi-story venue features Ground Floor (Huge spacious hall), First Floor (Fully air-conditioned), and Second Floor (Fully air-conditioned), complemented by an exclusive Dedicated Dining Hall. With a combined venue capacity of approximately 800 to 1,000 guests, we are equipped for grand celebrations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8DEC8]">
              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Inclusive Atmosphere</p>
                  <p className="text-xs text-[#6B5C52]">Welcoming guests and families of every religion and community.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Proprietor</p>
                  <p className="text-xs text-[#6B5C52]">Md Shamim Aktar</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="tel:+918420466636"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-md"
              >
                <Phone className="w-4 h-4" /> Call +91 84204 66636
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Multi-Photo Grid */}
        <div className="pt-8 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-[#2A1E17] text-center">
            Original Photographs of Shamim Palace Banquet
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E8DEC8] h-60">
              <img src={AUTHENTIC_IMAGES[0].src} alt={AUTHENTIC_IMAGES[0].title} className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E8DEC8] h-60">
              <img src={AUTHENTIC_IMAGES[1].src} alt={AUTHENTIC_IMAGES[1].title} className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E8DEC8] h-60">
              <img src={AUTHENTIC_IMAGES[3].src} alt={AUTHENTIC_IMAGES[3].title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Core Features Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <Sparkles className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">5-Star Palace Aesthetic</h3>
            <p className="text-sm text-[#6B5C52]">
              Sophisticated decor, floral entrance arches, ceiling lights, and spacious floor plans for beautiful memories.
            </p>
          </div>

          <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <Building className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">800–1,000 Guests Capacity</h3>
            <p className="text-sm text-[#6B5C52]">
              Multi-level venue layout ensures your guests enjoy ample space and effortless movement across all event floors.
            </p>
          </div>

          <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4">
            <MapPin className="w-8 h-8 text-[#B88E3E]" />
            <h3 className="font-serif text-2xl font-bold">Prime Mominpore Address</h3>
            <p className="text-sm text-[#6B5C52]">
              22 Hossain Shah Road, Mominpore, Kolkata. Central and accessible destination for guests across West Bengal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
