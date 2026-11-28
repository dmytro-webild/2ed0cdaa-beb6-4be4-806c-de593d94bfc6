import { Calendar, Phone, MessageCircle, Sparkles, Heart, Users, Award, Crown } from "lucide-react";

export default function EventsPage() {
  const authenticImage = "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795877582237-bomk2m9t.jpg";

  const eventsList = [
    {
      title: "Weddings",
      subtitle: "Multi-Floor Regal Experience",
      desc: "Accommodate up to 1,000 guests across our Ground Floor grand hall, 1st & 2nd AC halls with spacious stage setups and mandap decor.",
      icon: Crown,
    },
    {
      title: "Receptions",
      subtitle: "Sacred Rituals & Evening Banquets",
      desc: "Climate-controlled luxury AC halls for Walima banquets, Nikah vows, and evening receptions with dedicated dining floor.",
      icon: Heart,
    },
    {
      title: "Engagements",
      subtitle: "Sangeet, Ring Ceremonies & Dance",
      desc: "Acoustically sound celebration halls for ring exchanges, Sangeet performances, music systems, and family celebration.",
      icon: Sparkles,
    },
    {
      title: "Anniversaries",
      subtitle: "Silver & Golden Milestones",
      desc: "Celebrate milestone wedding anniversaries with personalized seating layouts, warm hospitality, and festive food service.",
      icon: Award,
    },
    {
      title: "Birthdays",
      subtitle: "Milestone Parties & Family Dinners",
      desc: "Joyous birthday celebrations in an elegant five-star setting for guests of all ages.",
      icon: Calendar,
    },
    {
      title: "Family Functions & Corporate Events",
      subtitle: "Community Gatherings & Business Meets",
      desc: "Spacious multi-floor venue welcoming families and organizations of every religion and community for social & corporate events.",
      icon: Users,
    },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
            Occasions & Banquets
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            EVENTS AT SHAMIM PALACE
          </h1>
          <p className="text-base text-[#6B5C52]">
            We host weddings, receptions, engagements, anniversaries, birthdays, family functions and corporate events in Kolkata.
          </p>
        </div>

        {/* Featured Event Banner */}
        <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
          <div className="lg:col-span-5 relative h-72 lg:h-auto">
            <img
              src={authenticImage}
              alt="Shamim Palace Banquet Event Ambience"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-4 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
              Palace Ambiance & Hospitality
            </span>
            <h2 className="font-serif text-3xl font-bold">
              Where Grand Celebrations Become Beautiful Memories
            </h2>
            <p className="text-sm sm:text-base text-[#4A3B32] font-medium leading-relaxed">
              Shamim Palace Banquet offers generous floor plans, 1st & 2nd floor air conditioning, a dedicated dining hall, and capacity for 800–1,000 guests. Proprietor Md Shamim Aktar welcomes guests and families of every religion and community.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="tel:+918420466636"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-md"
              >
                <Phone className="w-4 h-4" /> Call +91 84204 66636
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsList.map((ev, idx) => {
            const Icon = ev.icon;
            return (
              <div
                key={idx}
                className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] shadow-md hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#B88E3E] uppercase tracking-wider">
                      {ev.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-1 text-[#2A1E17]">{ev.title}</h3>
                  </div>
                  <p className="text-sm text-[#6B5C52] leading-relaxed">{ev.desc}</p>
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
            );
          })}
        </div>
      </div>
    </div>
  );
}
