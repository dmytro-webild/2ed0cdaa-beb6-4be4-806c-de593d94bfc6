import Media from "@/components/kit/Media";

export default function VenuePage() {
  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
            Exquisite Spaces & Capacity
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            OUR VENUE & FLOORS
          </h1>
          <p className="text-base text-[#6B5C52]">
            Discover the grand banquet layout at Shamim Palace Banquet. Featuring multi-level celebration halls and a dedicated dining floor designed for up to 1,000 guests.
          </p>
        </div>

        {/* Detailed Floor Breakdown Cards */}
        <div className="space-y-12">
          {/* Ground Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <Media
                src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-del-sol-1600.webp"
                alt="Ground Floor Banquet Hall"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B88E3E]">
                Level 1 • Grand Entry & Welcome
              </span>
              <h2 className="font-serif text-3xl font-bold">
                Ground Floor: Huge Spacious Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed">
                The Ground Floor offers an expansive, high-ceiling banquet hall designed to accommodate massive guest arrivals, floral welcome arches, photo backdrops, and lavish wedding mandaps or stage setups.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#6B5C52]">
                <li className="flex items-center gap-2">• Generous Stage Setup Area</li>
                <li className="flex items-center gap-2">• Seamless Guest Entrance Flow</li>
                <li className="flex items-center gap-2">• Elegant Lighting & Decor Ready</li>
                <li className="flex items-center gap-2">• Direct Access to Upper Floors</li>
              </ul>
            </div>
          </div>

          {/* First Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4 lg:order-1 order-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B88E3E]">
                Level 2 • Air-Conditioned Comfort
              </span>
              <h2 className="font-serif text-3xl font-bold">
                First Floor: Fully Air-Conditioned Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed">
                A pristine, climate-controlled luxury hall equipped with powerful central AC systems. Ideal for Nikah rituals, Sangeet performances, rings exchange, and seated guest receptions.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#6B5C52]">
                <li className="flex items-center gap-2">• 100% Central Air Conditioning</li>
                <li className="flex items-center gap-2">• Crystal Chandelier Ambience</li>
                <li className="flex items-center gap-2">• High-Fidelity Audio Setup Ready</li>
                <li className="flex items-center gap-2">• VIP Seating Arrangements</li>
              </ul>
            </div>
            <div className="lg:col-span-5 relative h-72 lg:h-auto lg:order-2 order-1">
              <Media
                src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-andalucia-1600.webp"
                alt="First Floor AC Banquet Hall"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Second Floor */}
          <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <Media
                src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-blanca-1600.webp"
                alt="Second Floor AC Banquet Hall"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B88E3E]">
                Level 3 • Royal Celebration Space
              </span>
              <h2 className="font-serif text-3xl font-bold">
                Second Floor: Fully Air-Conditioned Banquet Hall
              </h2>
              <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed">
                Featuring full air conditioning and versatile spatial layouts. Perfect for concurrent event programs, grand Walima celebrations, family social gatherings, and cultural evenings.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#6B5C52]">
                <li className="flex items-center gap-2">• Centralized Cooling Comfort</li>
                <li className="flex items-center gap-2">• Spacious Stage Backdrop Area</li>
                <li className="flex items-center gap-2">• Flexible Table & Chair Setup</li>
                <li className="flex items-center gap-2">• Bridal & Family Room Access</li>
              </ul>
            </div>
          </div>

          {/* Dedicated Dining Hall */}
          <div className="card rounded-3xl overflow-hidden bg-[#2A1E17] text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 shadow-2xl border border-[#C5A059]/30">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
                Specialized Culinary Floor
              </span>
              <h2 className="font-serif text-3xl font-bold text-white">
                Dedicated Dining Hall
              </h2>
              <p className="text-sm sm:text-base text-[#D1C4B8] leading-relaxed">
                A purpose-built, dedicated dining hall designed exclusively for catering service, traditional dining, and buffet setups. Prevents crowd congestion on ceremony floors and ensures a clean, dignified feast experience for all guests.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="tel:+918420466636"
                  className="px-6 py-3 rounded-full bg-[#B88E3E] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors"
                >
                  Inquire Date Availability
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative h-72 lg:h-auto">
              <Media
                src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/the-meridian-1600.webp"
                alt="Dedicated Dining Hall"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
