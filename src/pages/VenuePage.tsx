import { Phone, MessageCircle } from "lucide-react";

export default function VenuePage() {
  const authenticImage = "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795877582237-bomk2m9t.jpg";

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
            Exquisite Multi-Floor Layout
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            OUR VENUE & FLOORS
          </h1>
          <p className="text-base text-[#6B5C52]">
            Discover the grand multi-floor banquet layout at Shamim Palace Banquet. Ground Floor, 1st AC Floor, 2nd AC Floor, and Dedicated Dining Hall with a combined capacity of 800–1,000 guests.
          </p>
        </div>

        {/* Detailed Floor Breakdown Cards */}
        <div className="space-y-12">
          {/* Ground Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <img
                src={authenticImage}
                alt="Ground Floor Banquet Entrance & Decor"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
                Level 1 • Grand Entry & Welcome
              </span>
              <h2 className="font-serif text-3xl font-bold">
                Ground Floor: Huge Spacious Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed font-medium">
                The Ground Floor features a huge, spacious banquet hall designed to comfortably handle guest receptions, floral entrance displays, photo backdrops, and lavish wedding stage setups.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-[#6B5C52] pt-2">
                <li className="flex items-center gap-2">• Generous Stage Setup Area</li>
                <li className="flex items-center gap-2">• Seamless Guest Entrance Flow</li>
                <li className="flex items-center gap-2">• Elegant Floral & Lighting Decor</li>
                <li className="flex items-center gap-2">• Direct Access to AC Upper Floors</li>
              </ul>
            </div>
          </div>

          {/* First Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4 lg:order-1 order-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
                Level 2 • Climate-Controlled Luxury
              </span>
              <h2 className="font-serif text-3xl font-bold">
                First Floor: Fully Air-Conditioned Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed font-medium">
                A fully air-conditioned banquet hall equipped with central AC for guest comfort during warm Kolkata weather. Ideal for wedding vows, Nikah ceremonies, and evening receptions.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-[#6B5C52] pt-2">
                <li className="flex items-center gap-2">• 100% Central Air Conditioning</li>
                <li className="flex items-center gap-2">• Sophisticated Ambient Lighting</li>
                <li className="flex items-center gap-2">• Acoustic Sound Readiness</li>
                <li className="flex items-center gap-2">• Comfortable Guest Seating</li>
              </ul>
            </div>
            <div className="lg:col-span-5 relative h-72 lg:h-auto lg:order-2 order-1">
              <img
                src={authenticImage}
                alt="First Floor AC Banquet Hall"
                className="w-full h-full object-cover filter brightness-95"
              />
            </div>
          </div>

          {/* Second Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <img
                src={authenticImage}
                alt="Second Floor AC Banquet Hall"
                className="w-full h-full object-cover filter brightness-90"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
                Level 3 • Royal Celebration Space
              </span>
              <h2 className="font-serif text-3xl font-bold">
                Second Floor: Fully Air-Conditioned Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed font-medium">
                Full central air conditioning provides maximum guest comfort across this spacious celebration floor. Perfect for Sangeet music performances, walima banquets, and milestone anniversaries.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-[#6B5C52] pt-2">
                <li className="flex items-center gap-2">• Powerful Central Cooling</li>
                <li className="flex items-center gap-2">• Spacious Stage Backdrop Area</li>
                <li className="flex items-center gap-2">• Flexible Table & Chair Setup</li>
                <li className="flex items-center gap-2">• Ideal for Large Gatherings</li>
              </ul>
            </div>
          </div>

          {/* Dedicated Dining Hall */}
          <div className="card rounded-3xl overflow-hidden bg-[#2A1E17] text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 shadow-2xl border border-[#C5A059]/30">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                Specialized Culinary Floor
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Dedicated Dining Hall
              </h2>
              <p className="text-sm sm:text-base text-[#D1C4B8] leading-relaxed">
                A separate, dedicated dining hall designed exclusively for food service, buffet counters, and traditional dining arrangements. Kept isolated from ceremony halls for cleanliness, comfort, and smooth guest dining flow.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="tel:+918420466636"
                  className="px-6 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-lg"
                >
                  <Phone className="w-4 h-4 inline mr-2" />
                  Call +91 84204 66636
                </a>
                <a
                  href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 inline mr-2 fill-current" />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <img
                src={authenticImage}
                alt="Dedicated Dining Hall Setup"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
