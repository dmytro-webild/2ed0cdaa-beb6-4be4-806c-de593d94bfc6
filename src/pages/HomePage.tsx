import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Mail, Sparkles, Building, Users, ShieldCheck, Heart, Award, Calendar, CheckCircle2 } from "lucide-react";
import Media from "@/components/kit/Media";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Wedding",
    eventDate: "",
    guestCount: "500-800",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      {/* SECTION 1: HERO */}
      <div id="hero" data-webild-section="HeroSection" data-webild-section-id="HeroSection-1" data-section="hero">
        <section className="relative min-h-[85vh] flex items-center justify-center bg-[#1F150E] text-[#FAF7F2] overflow-hidden py-20 px-4">
          {/* Subtle Ambient Background Layer */}
          <div className="absolute inset-0 z-0 opacity-30">
            <Media
              src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/statement-1600.webp"
              alt="Shamim Palace Banquet Luxury Ambience"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E] via-[#1F150E]/80 to-transparent z-0" />

          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B88E3E]/20 border border-[#B88E3E]/40 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Kolkata's Premier Celebration Destination
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF7F2] leading-tight">
              SHAMIM PALACE <span className="block text-[#C5A059] italic font-normal text-3xl sm:text-5xl lg:text-6xl mt-2">BANQUET</span>
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[#E5D9C5] max-w-3xl mx-auto">
              "Where Grand Celebrations Become Beautiful Memories."
            </p>

            <p className="text-sm sm:text-base text-[#D1C4B8] max-w-2xl mx-auto leading-relaxed">
              Experience grand luxury at 22 Hossain Shah Road, Mominpore, Kolkata. Featuring 3 spacious banquet floors, dedicated dining hall, and capacity for 800–1,000 guests.
            </p>

            {/* Quick Venue Badge Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              <div className="p-3 rounded-lg bg-[#2A1E17]/80 border border-[#3D2C22] text-center">
                <span className="block text-xs text-[#C5A059]">Ground Floor</span>
                <span className="text-sm font-semibold text-white">Spacious Grand Hall</span>
              </div>
              <div className="p-3 rounded-lg bg-[#2A1E17]/80 border border-[#3D2C22] text-center">
                <span className="block text-xs text-[#C5A059]">1st & 2nd Floor</span>
                <span className="text-sm font-semibold text-white">Fully AC Halls</span>
              </div>
              <div className="p-3 rounded-lg bg-[#2A1E17]/80 border border-[#3D2C22] text-center">
                <span className="block text-xs text-[#C5A059]">Dining Space</span>
                <span className="text-sm font-semibold text-white">Dedicated Dining Hall</span>
              </div>
              <div className="p-3 rounded-lg bg-[#2A1E17]/80 border border-[#3D2C22] text-center">
                <span className="block text-xs text-[#C5A059]">Capacity</span>
                <span className="text-sm font-semibold text-white">800 – 1,000 Guests</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+918420466636"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B88E3E] text-white font-semibold text-sm hover:bg-[#99732F] transition-all shadow-lg hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                Call Now (+91 84204 66636)
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1EBE57] transition-all shadow-lg hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                WhatsApp Enquiry
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#C5A059] text-[#C5A059] font-semibold text-sm hover:bg-[#C5A059] hover:text-[#1F150E] transition-all"
              >
                Book Venue Online
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 2: OUR VENUE */}
      <div id="venue" data-webild-section="VenueDetails" data-webild-section-id="VenueDetails-1" data-section="venue">
        <section className="py-20 px-4 bg-[#FAF7F2] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
                Architectural Splendor
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                OUR VENUE
              </h2>
              <p className="text-base text-[#6B5C52]">
                Shamim Palace Banquet offers multi-level grand event spaces designed for regal weddings, receptions, and memorable celebrations in Kolkata.
              </p>
            </div>

            {/* Venue Floor Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Ground Floor */}
              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2A1E17]">
                  Ground Floor
                </h3>
                <p className="text-sm font-semibold text-[#B88E3E]">
                  Huge Spacious Banquet Hall
                </p>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  Ideal for grand stage setups, mandap designs, guest receptions, and grand welcome lobbies with generous space and elegant entrance flow.
                </p>
              </div>

              {/* First Floor */}
              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2A1E17]">
                  First Floor
                </h3>
                <p className="text-sm font-semibold text-[#B88E3E]">
                  Fully Air-Conditioned Hall
                </p>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  Climate-controlled luxury banquet space with central air conditioning, crystal chandelier lighting, and comfortable seating layouts.
                </p>
              </div>

              {/* Second Floor */}
              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2A1E17]">
                  Second Floor
                </h3>
                <p className="text-sm font-semibold text-[#B88E3E]">
                  Fully Air-Conditioned Hall
                </p>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  Spacious AC celebration floor for ceremonies, sangeet, walima gatherings, and main stage performances with prime acoustics.
                </p>
              </div>

              {/* Dedicated Dining Hall */}
              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2A1E17]">
                  Dedicated Dining Hall
                </h3>
                <p className="text-sm font-semibold text-[#B88E3E]">
                  Seamless Catering & Feast Setup
                </p>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  Separate, hygienic dining area designed to comfortably accommodate high-volume catering, buffet tables, and traditional dining arrangements.
                </p>
              </div>
            </div>

            {/* Capacity Banner */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-[#2A1E17] via-[#3D2C22] to-[#2A1E17] text-[#FAF7F2] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-[#C5A059]/30">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">
                  Combined Venue Capacity
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                  Accommodating 800 – 1,000 Guests
                </h3>
                <p className="text-sm text-[#D1C4B8]">
                  From intimate rituals to magnificent wedding galas, our multi-floor banquet handles large gatherings with ease.
                </p>
              </div>

              <div className="flex gap-3 shrink-0">
                <a
                  href="tel:+918420466636"
                  className="px-5 py-3 rounded-full bg-[#B88E3E] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors"
                >
                  Check Availability
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 3: ABOUT US */}
      <div id="about" data-webild-section="AboutUsSection" data-webild-section-id="AboutUsSection-1" data-section="about">
        <section className="py-20 px-4 bg-[#F4EFE6] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Media Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Media
                  src="https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-serena-1600.webp"
                  alt="Shamim Palace Banquet Premises"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E17]/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                      Proprietor & Host
                    </p>
                    <p className="font-serif text-2xl font-bold">
                      Md Shamim Aktar
                    </p>
                    <p className="text-xs text-[#E5D9C5]">
                      Owner, Shamim Palace Banquet
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
                Warm Hospitality & Tradition
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                ABOUT SHAMIM PALACE BANQUET
              </h2>

              <p className="text-base sm:text-lg text-[#4A3B32] leading-relaxed">
                Shamim Palace Banquet is an elegant destination for weddings, receptions and special celebrations. We offer spacious event facilities, comfortable surroundings and warm hospitality. We welcome guests and families of every religion and community.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8DEC8]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[#2A1E17] text-sm">Inclusive Atmosphere</h4>
                    <p className="text-xs text-[#6B5C52]">Welcoming celebrations from all religions & cultural communities.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[#2A1E17] text-sm">Personal Leadership</h4>
                    <p className="text-xs text-[#6B5C52]">Managed directly under the guidance of Md Shamim Aktar.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[#2A1E17] text-sm">Prime Mominpore Location</h4>
                    <p className="text-xs text-[#6B5C52]">Situated at 22 Hossain Shah Road, Kolkata with smooth guest accessibility.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[#2A1E17] text-sm">Flexible Floor Options</h4>
                    <p className="text-xs text-[#6B5C52]">Ground, 1st AC, 2nd AC & Dedicated Dining Hall.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2A1E17] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-[#B88E3E] transition-colors"
                >
                  Read Full Story
                </Link>
                <a
                  href="tel:+918420466636"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B88E3E] hover:underline"
                >
                  <Phone className="w-4 h-4" /> Speak with Management
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 4: FACILITIES */}
      <div id="facilities" data-webild-section="FacilitiesSection" data-webild-section-id="FacilitiesSection-1" data-section="facilities">
        <section className="py-20 px-4 bg-[#FAF7F2] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
                World-Class Amenities
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                PALACE FACILITIES
              </h2>
              <p className="text-base text-[#6B5C52]">
                Everything required for an unforgettable, seamless celebration under one grand roof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-3">
                <Award className="w-8 h-8 text-[#B88E3E]" />
                <h3 className="font-serif text-xl font-bold">Climate Control</h3>
                <p className="text-sm text-[#6B5C52]">
                  High-capacity central air conditioning on the 1st and 2nd floors ensures total comfort for all guests regardless of Kolkata weather.
                </p>
              </div>

              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-3">
                <Users className="w-8 h-8 text-[#B88E3E]" />
                <h3 className="font-serif text-xl font-bold">Dedicated Dining Hall</h3>
                <p className="text-sm text-[#6B5C52]">
                  A clean, spacious dining floor that avoids crowding in main ceremony areas and allows smooth buffet and seated feast service.
                </p>
              </div>

              <div className="card rounded-2xl p-6 bg-white border border-[#E8DEC8] space-y-3">
                <Sparkles className="w-8 h-8 text-[#B88E3E]" />
                <h3 className="font-serif text-xl font-bold">Stage & Mandap Setup</h3>
                <p className="text-sm text-[#6B5C52]">
                  High ceilings and expansive floor plans designed for lavish stage backdrops, floral mandaps, photo booths, and bridal entry aisles.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 5: EVENTS */}
      <div id="events" data-webild-section="EventsSection" data-webild-section-id="EventsSection-1" data-section="events">
        <section className="py-20 px-4 bg-[#1F150E] text-[#FAF7F2]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                Memorable Occasions
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                EVENTS WE HOST
              </h2>
              <p className="text-base text-[#D1C4B8]">
                From grand wedding rituals to joyous family reunions and corporate galas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Grand Royal Weddings", desc: "Lavish decor, spacious stage setups, and multi-floor arrangements for unforgettable wedding vows." },
                { title: "Walima & Nikah Ceremonies", desc: "Regal ambience and dedicated dining hall for sacred Nikah and grand Walima banquets." },
                { title: "Engagement & Sangeet", desc: "Acoustically sound AC halls perfect for music, dance performances, and family celebrations." },
                { title: "Reception Parties", desc: "Sophisticated venue layout welcoming up to 1,000 guests for grand evening receptions." },
                { title: "Birthdays & Anniversaries", desc: "Intimate or grand milestone birthday parties and silver/golden anniversary banquets." },
                { title: "Corporate & Cultural Banquets", desc: "Professional environment for company annual meets, award galas, and community gatherings." },
              ].map((ev, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#2A1E17] border border-[#3D2C22] space-y-3">
                  <Calendar className="w-6 h-6 text-[#C5A059]" />
                  <h3 className="font-serif text-xl font-bold text-white">{ev.title}</h3>
                  <p className="text-sm text-[#D1C4B8]">{ev.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 6: GALLERY PREVIEW */}
      <div id="gallery" data-webild-section="GallerySection" data-webild-section-id="GallerySection-1" data-section="gallery">
        <section className="py-20 px-4 bg-[#FAF7F2] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
                Palace Ambiance
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                BANQUET GALLERY
              </h2>
              <p className="text-base text-[#6B5C52]">
                Explore photos of our grand hall interiors, dining space, and event setups.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-del-sol-1600.webp", title: "Grand Hall View" },
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-andalucia-1600.webp", title: "Air-Conditioned AC Hall" },
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/the-meridian-1600.webp", title: "Dedicated Dining Space" },
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-blanca-1600.webp", title: "Stage & Lighting Setup" },
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-dorada-1600.webp", title: "Welcoming Palace Lobby" },
                { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/cta-bg-1600.webp", title: "Night Evening Illuminations" },
              ].map((item, idx) => (
                <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-md border border-[#E8DEC8] h-64">
                  <Media
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E17]/80 via-transparent to-transparent flex items-end p-4">
                    <span className="font-serif text-lg font-bold text-white">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 7: CONTACT & ENQUIRY FORM */}
      <div id="contact" data-webild-section="ContactSection" data-webild-section-id="ContactSection-1" data-section="contact">
        <section className="py-20 px-4 bg-[#F4EFE6] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
                Get In Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                BOOK YOUR CELEBRATION
              </h2>
              <p className="text-base text-[#6B5C52]">
                Contact proprietor Md Shamim Aktar and our booking team for date availability, floor reservations, and enquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Contact Info Card */}
              <div className="lg:col-span-5 space-y-6 bg-white p-8 rounded-3xl border border-[#E8DEC8] shadow-lg">
                <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                  Venue & Contact Details
                </h3>

                <div className="space-y-4 text-sm text-[#4A3B32]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Address:</p>
                      <p>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Phone & WhatsApp:</p>
                      <a href="tel:+918420466636" className="text-[#B88E3E] font-bold hover:underline">
                        +91 84204 66636
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Email:</p>
                      <a href="mailto:shamimpalace22@gmail.com" className="text-[#B88E3E] hover:underline">
                        shamimpalace22@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Owner:</p>
                      <p>Md Shamim Aktar</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E8DEC8] space-y-3">
                  <p className="text-xs text-[#6B5C52]">Instant Enquiry Options:</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:+918420466636"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#B88E3E] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors"
                    >
                      <Phone className="w-4 h-4" /> Call Now
                    </a>
                    <a
                      href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-[#E8DEC8] shadow-lg">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#F4EFE6] text-[#B88E3E] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Enquiry Submitted Successfully!
                    </h3>
                    <p className="text-sm text-[#6B5C52] max-w-md mx-auto">
                      Thank you, {formData.name || "Guest"}. Owner Md Shamim Aktar and the Shamim Palace Banquet team will contact you shortly regarding your {formData.eventType} event.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-[#B88E3E] text-white text-xs font-semibold uppercase tracking-wider"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Online Date Booking Enquiry
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 Mobile number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Email Address</label>
                        <input
                          type="email"
                          placeholder="yourname@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Event Type *</label>
                        <select
                          value={formData.eventType}
                          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
                        >
                          <option value="Wedding">Wedding Rituals & Reception</option>
                          <option value="Walima">Walima & Nikah Ceremony</option>
                          <option value="Sangeet">Sangeet / Engagement</option>
                          <option value="Birthday">Birthday / Anniversary</option>
                          <option value="Corporate">Corporate / Social Gala</option>
                          <option value="Other">Other Celebration</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Event Date</label>
                        <input
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Expected Guests</label>
                        <select
                          value={formData.guestCount}
                          onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
                        >
                          <option value="200-500">200 – 500 Guests</option>
                          <option value="500-800">500 – 800 Guests</option>
                          <option value="800-1000">800 – 1,000 Guests (Full Palace)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2A1E17] mb-1">Your Message / Special Requests</label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about floor requirements, dining preferences..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#99732F] transition-all shadow-md"
                    >
                      Submit Booking Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
