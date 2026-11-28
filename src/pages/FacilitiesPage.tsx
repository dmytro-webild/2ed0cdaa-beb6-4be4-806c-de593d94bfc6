import { Award, Users, Sparkles, ShieldCheck, Heart, Building, Phone } from "lucide-react";
import { AUTHENTIC_IMAGES } from "@/utils/authenticMedia";

export default function FacilitiesPage() {
  const facilitiesList = [
    {
      icon: Award,
      title: "Central Air Conditioning",
      desc: "First & Second floors are equipped with high-efficiency central AC systems ensuring guest comfort in any season.",
    },
    {
      icon: Users,
      title: "Dedicated Dining Hall",
      desc: "Separate dedicated dining space designed to comfortably manage buffet counters, live food stalls, and seated dining for 800–1,000 guests.",
    },
    {
      icon: Building,
      title: "Spacious Multi-Floor Layout",
      desc: "Three full celebration floors (Ground, 1st, 2nd) allowing simultaneous reception, ritual, and gathering arrangements.",
    },
    {
      icon: Sparkles,
      title: "Grand Stage & Decor Capability",
      desc: "High ceiling clearance and open floor plans designed to accommodate floral mandaps, LED screens, and royal backdrops.",
    },
    {
      icon: ShieldCheck,
      title: "Hygienic & Managed Premises",
      desc: "Maintained under the direct supervision of owner Md Shamim Aktar for spotless cleanliness and smooth operation.",
    },
    {
      icon: Heart,
      title: "Inclusive Community Welcome",
      desc: "Warm hospitality and inclusive atmosphere welcoming celebrations across all religious traditions and cultural background.",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
            Five-Star Guest Amenities
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            PALACE FACILITIES
          </h1>
          <p className="text-base text-[#6B5C52]">
            Discover the comprehensive amenities provided at Shamim Palace Banquet to make your wedding or event effortless.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                <p className="text-sm text-[#6B5C52] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Venue Facilities Gallery */}
        <div className="space-y-6 pt-8 border-t border-[#E8DEC8]">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
              Authentic Venue Photos
            </span>
            <h2 className="font-serif text-3xl font-bold">
              EXPLORE OUR SPACES
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E8DEC8] h-64">
              <img src={AUTHENTIC_IMAGES[1].src} alt={AUTHENTIC_IMAGES[1].title} className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E8DEC8] h-64">
              <img src={AUTHENTIC_IMAGES[3].src} alt={AUTHENTIC_IMAGES[3].title} className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E8DEC8] h-64">
              <img src={AUTHENTIC_IMAGES[0].src} alt={AUTHENTIC_IMAGES[0].title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#2A1E17] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C5A059]/30">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Want to Tour the Facilities in Person?
            </h3>
            <p className="text-sm text-[#D1C4B8]">
              Contact Md Shamim Aktar to schedule a private walkthrough of our Ground, 1st, 2nd floor & Dining Hall.
            </p>
          </div>

          <a
            href="tel:+918420466636"
            className="shrink-0 px-6 py-3.5 rounded-full bg-[#B88E3E] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors"
          >
            <Phone className="w-4 h-4 inline mr-2" />
            Book Site Visit
          </a>
        </div>
      </div>
    </div>
  );
}
