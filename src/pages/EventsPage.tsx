import { Calendar } from "lucide-react";
import Media from "@/components/kit/Media";

export default function EventsPage() {
  const eventsList = [
    {
      title: "Grand Weddings & Receptions",
      subtitle: "Multi-Floor Regal Experience",
      desc: "Accommodate up to 1,000 guests across 3 floor levels with grand mandap setup on the Ground Floor and AC halls for receptions.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-dorada-1600.webp",
    },
    {
      title: "Nikah & Walima Ceremonies",
      subtitle: "Sacred Ceremonies & Festive Feasts",
      desc: "Sacred, respectful environment with dedicated dining floor for traditional feasts and central AC halls for Nikah ceremonies.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/statement-1600.webp",
    },
    {
      title: "Engagement & Sangeet Celebrations",
      subtitle: "Music, Dance & Joyful Gatherings",
      desc: "Acoustically tuned AC halls for music systems, dance performances, ring ceremonies, and family gatherings.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-serena-1600.webp",
    },
    {
      title: "Birthday & Milestone Anniversaries",
      subtitle: "Family Memories & Parties",
      desc: "Celebrate silver, golden, or milestone birthdays in a lavish, five-star palace setting with customized table arrangements.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-blanca-1600.webp",
    },
    {
      title: "Corporate Banquets & Conferences",
      subtitle: "Professional Corporate Events",
      desc: "Ideal setup for annual corporate dinners, product launches, award ceremonies, and business gatherings in Kolkata.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/the-meridian-1600.webp",
    },
    {
      title: "Cultural & Community Functions",
      subtitle: "Warm Inclusive Gatherings",
      desc: "Shamim Palace Banquet proudly welcomes families and organizations of all religions and communities.",
      img: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/cta-bg-1600.webp",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
            Celebrations Hosted
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            EVENTS AT SHAMIM PALACE
          </h1>
          <p className="text-base text-[#6B5C52]">
            From sacred wedding rituals to grand walima receptions and milestone parties, our venue offers the perfect backdrop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsList.map((ev, idx) => (
            <div
              key={idx}
              className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] shadow-lg hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <Media
                  src={ev.img}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#B88E3E] uppercase tracking-wider">
                    {ev.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mt-1 text-[#2A1E17]">{ev.title}</h3>
                  <p className="text-sm text-[#6B5C52] mt-2 leading-relaxed">{ev.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#E8DEC8]">
                  <a
                    href="tel:+918420466636"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B88E3E] hover:underline"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Book Date For {ev.title}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
