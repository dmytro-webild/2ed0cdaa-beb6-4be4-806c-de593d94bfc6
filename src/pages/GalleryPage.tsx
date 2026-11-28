import { useState } from "react";
import { Crown, Building, Sparkles, ShieldCheck, Heart, MapPin, Phone, MessageCircle, Maximize2, X } from "lucide-react";
import { AUTHENTIC_IMAGES } from "@/utils/authenticMedia";

export default function GalleryPage() {
  const [selectedImg, setSelectedImg] = useState<{ src: string; title: string; description: string } | null>(null);

  const galleryHighlights = [
    {
      title: "Ground Floor Grand Hall",
      subtitle: "Huge Spacious Celebration Floor",
      desc: "Designed for grand entrance flows, floral welcome gates, and lavish stage backdrop setups.",
      icon: Building,
      img: AUTHENTIC_IMAGES[5].src,
    },
    {
      title: "First Floor Banquet Hall",
      subtitle: "100% Central Air Conditioning",
      desc: "Climate-controlled luxury hall for Nikah ceremonies, reception banquets, and evening celebrations.",
      icon: Sparkles,
      img: AUTHENTIC_IMAGES[1].src,
    },
    {
      title: "Second Floor Banquet Hall",
      subtitle: "Fully AC Event Space",
      desc: "Spacious AC floor for Sangeet music performances, family functions, and Walima gatherings.",
      icon: ShieldCheck,
      img: AUTHENTIC_IMAGES[2].src,
    },
    {
      title: "Dedicated Dining Hall",
      subtitle: "Exclusive Food & Feast Level",
      desc: "A separate, hygienic floor for buffet counters, live food stalls, and comfortable dining.",
      icon: Heart,
      img: AUTHENTIC_IMAGES[3].src,
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EFE6] border border-[#E8DEC8] text-[#B88E3E] text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            Authentic Media Gallery
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            PALACE GALLERY
          </h1>
          <p className="text-base text-[#6B5C52]">
            Explore original photographs of Shamim Palace Banquet in Mominpore, Kolkata. Multi-floor banquet halls, fully air-conditioned spaces, and dedicated dining facilities.
          </p>
        </div>

        {/* Multi-Photo Authentic Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AUTHENTIC_IMAGES.map((imgItem, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImg(imgItem)}
              className="group card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#1F150E]">
                <img
                  src={imgItem.src}
                  alt={imgItem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2A1E17]/80 backdrop-blur-md text-[#C5A059] text-[10px] font-bold uppercase tracking-wider border border-[#C5A059]/30">
                  {imgItem.category}
                </span>
                <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-[#B88E3E] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-[#2A1E17] group-hover:text-[#B88E3E] transition-colors">
                  {imgItem.title}
                </h3>
                <p className="text-xs text-[#6B5C52] leading-relaxed">
                  {imgItem.description}
                </p>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-[#F4EFE6] flex items-center justify-between text-[11px] font-bold text-[#B88E3E]">
                <span>Shamim Palace Banquet</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Mominpore, Kolkata
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Venue Floor Highlights Breakdown */}
        <div className="space-y-8 pt-8 border-t border-[#E8DEC8]">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
              Palace Architectural Breakdown
            </span>
            <h2 className="font-serif text-3xl font-bold">
              VENUE FLOORS AT A GLANCE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="card rounded-3xl p-6 bg-white border border-[#E8DEC8] space-y-4 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="relative h-40 rounded-2xl overflow-hidden mb-3">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#B88E3E]">
                        {item.subtitle}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#2A1E17] mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#6B5C52] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E8DEC8] flex items-center justify-between text-[11px] text-[#B88E3E] font-bold">
                    <span>Capacity: 800–1,000</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lightbox Image View Modal */}
        {selectedImg && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setSelectedImg(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#1F150E] rounded-3xl overflow-hidden border border-[#C5A059]/40 text-[#FAF7F2] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#B88E3E] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[65vh] w-full bg-black">
                <img
                  src={selectedImg.src}
                  alt={selectedImg.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 space-y-2 bg-[#2A1E17]">
                <h3 className="font-serif text-2xl font-bold text-[#C5A059]">
                  {selectedImg.title}
                </h3>
                <p className="text-sm text-[#D1C4B8]">
                  {selectedImg.description}
                </p>
                <p className="text-xs text-[#99732F] pt-2">
                  Shamim Palace Banquet • 22 Hossain Shah Road, Mominpore, Kolkata • Owner: Md Shamim Aktar
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Direct Booking CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#2A1E17] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C5A059]/30 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Schedule a Personal Walkthrough of Shamim Palace
            </h3>
            <p className="text-xs sm:text-sm text-[#D1C4B8]">
              Contact proprietor Md Shamim Aktar to inspect all 3 banquet floors and the dedicated dining hall.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:+918420466636"
              className="px-6 py-3 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-md"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Call Now
            </a>
            <a
              href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 inline mr-2 fill-current" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
