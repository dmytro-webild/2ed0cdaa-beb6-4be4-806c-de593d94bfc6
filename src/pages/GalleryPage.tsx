import { Crown, Building, Sparkles, ShieldCheck, Heart, MapPin, Phone, MessageCircle } from "lucide-react";

export default function GalleryPage() {
  const authenticImage = "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795877582237-bomk2m9t.jpg";

  const galleryHighlights = [
    {
      title: "Ground Floor Grand Hall",
      subtitle: "Huge Spacious Celebration Floor",
      desc: "Designed for grand entrance flows, floral welcome gates, and lavish stage backdrop setups.",
      icon: Building,
    },
    {
      title: "First Floor Banquet Hall",
      subtitle: "100% Central Air Conditioning",
      desc: "Climate-controlled luxury hall for Nikah ceremonies, reception banquets, and evening celebrations.",
      icon: Sparkles,
    },
    {
      title: "Second Floor Banquet Hall",
      subtitle: "Fully AC Event Space",
      desc: "Spacious AC floor for Sangeet music performances, family functions, and Walima gatherings.",
      icon: ShieldCheck,
    },
    {
      title: "Dedicated Dining Hall",
      subtitle: "Exclusive Food & Feast Level",
      desc: "A separate, hygienic floor for buffet counters, live food stalls, and comfortable dining.",
      icon: Heart,
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
            Authentic Venue Gallery
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            PALACE GALLERY
          </h1>
          <p className="text-base text-[#6B5C52]">
            Explore authentic photographs and architectural highlights of Shamim Palace Banquet in Kolkata.
          </p>
        </div>

        {/* Featured Main Photograph */}
        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group h-[420px] sm:h-[540px]">
            <img
              src={authenticImage}
              alt="Shamim Palace Banquet Decor & Entrance Hallway"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E]/95 via-transparent to-transparent flex flex-col justify-end p-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059] text-white text-[10px] font-bold uppercase tracking-widest w-fit mb-2">
                <Crown className="w-3.5 h-3.5" /> Authentic Venue Photograph
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Grand Entrance & Floral Hallway Illumination
              </h2>
              <p className="text-xs sm:text-sm text-[#D1C4B8] mt-2 max-w-2xl">
                22 Hossain Shah Road, Mominpore, Kolkata • Owner: Md Shamim Aktar. Featuring multi-floor banquet halls, air conditioning, and dedicated dining space.
              </p>
            </div>
          </div>
        </div>

        {/* Palace Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="card rounded-3xl p-6 bg-white border border-[#E8DEC8] space-y-4 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#B88E3E]">
                      {item.subtitle}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#2A1E17] mt-1">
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

        {/* Direct Contact Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#2A1E17] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C5A059]/30 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Schedule a Personal Walkthrough of Shamim Palace
            </h3>
            <p className="text-xs sm:text-sm text-[#D1C4B8]">
              Contact Md Shamim Aktar to inspect all 3 banquet floors and the dedicated dining hall.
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
              href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet..."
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
