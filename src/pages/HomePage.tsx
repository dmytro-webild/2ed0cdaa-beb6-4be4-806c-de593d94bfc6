import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Mail, Sparkles, Building, Users, ShieldCheck, Calendar, CheckCircle2, Crown, ChevronRight } from "lucide-react";
import { AUTHENTIC_IMAGES } from "@/utils/authenticMedia";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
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
        <section className="relative min-h-[92vh] flex items-center justify-center bg-[#1F150E] text-[#FAF7F2] overflow-hidden py-24 px-4">
          {/* Ambient Background Layer featuring authentic venue photo */}
          <div className="absolute inset-0 z-0 opacity-30">
            <img
              src={AUTHENTIC_IMAGES[0].src}
              alt="Shamim Palace Banquet Grand Interior Hallway decor"
              className="w-full h-full object-cover filter brightness-75 blur-[1px]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E] via-[#1F150E]/85 to-[#1F150E]/60 z-0" />

          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#B88E3E]/20 border border-[#B88E3E]/40 text-[#C5A059] text-xs font-bold tracking-widest uppercase shadow-inner">
              <Crown className="w-4 h-4" />
              Kolkata's Premier Luxury Banquet & Celebration Venue
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF7F2] leading-tight drop-shadow-md">
              SHAMIM PALACE <span className="block text-[#C5A059] italic font-normal text-3xl sm:text-5xl lg:text-6xl mt-2">BANQUET</span>
            </h1>

            <p className="font-serif italic text-2xl sm:text-3xl text-[#E5D9C5] max-w-3xl mx-auto leading-snug">
              "Where Grand Celebrations Become Beautiful Memories."
            </p>

            <p className="text-sm sm:text-base text-[#D1C4B8] max-w-2xl mx-auto leading-relaxed">
              Experience regal luxury at 22 Hossain Shah Road, Mominpore, Kolkata. Featuring 3 spacious banquet floors, a dedicated dining hall, and a combined capacity for 800–1,000 guests.
            </p>

            {/* Quick Venue Badge Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="p-4 rounded-2xl bg-[#2A1E17]/90 border border-[#3D2C22] text-center shadow-lg">
                <span className="block text-xs uppercase font-bold text-[#C5A059] tracking-wider">Ground Floor</span>
                <span className="text-sm font-semibold text-white mt-1 block">Huge Spacious Hall</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#2A1E17]/90 border border-[#3D2C22] text-center shadow-lg">
                <span className="block text-xs uppercase font-bold text-[#C5A059] tracking-wider">First Floor</span>
                <span className="text-sm font-semibold text-white mt-1 block">Fully AC Banquet Hall</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#2A1E17]/90 border border-[#3D2C22] text-center shadow-lg">
                <span className="block text-xs uppercase font-bold text-[#C5A059] tracking-wider">Second Floor</span>
                <span className="text-sm font-semibold text-white mt-1 block">Fully AC Banquet Hall</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#2A1E17]/90 border border-[#3D2C22] text-center shadow-lg">
                <span className="block text-xs uppercase font-bold text-[#C5A059] tracking-wider">Dining Space</span>
                <span className="text-sm font-semibold text-white mt-1 block">Dedicated Dining Hall</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+918420466636"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#B88E3E] text-white font-bold text-sm hover:bg-[#99732F] transition-all shadow-xl hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                Call Now (+91 84204 66636)
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#1EBE57] transition-all shadow-xl hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                WhatsApp Enquiry
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#C5A059] text-[#C5A059] font-bold text-sm hover:bg-[#C5A059] hover:text-[#1F150E] transition-all"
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
                Palace Architecture & Layout
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                OUR VENUE
              </h2>
              <p className="text-base text-[#6B5C52]">
                Shamim Palace Banquet offers multi-level grand event spaces designed for regal weddings, receptions, and memorable celebrations in Kolkata.
              </p>
            </div>

            {/* Venue Floor Cards Grid with Authentic Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Ground Floor */}
              <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img src={AUTHENTIC_IMAGES[5].src} alt="Ground Floor Banquet Hall" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Ground Floor
                    </h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4EFE6] text-xs font-bold text-[#B88E3E]">
                      Huge Spacious Banquet Hall
                    </span>
                    <p className="text-sm text-[#6B5C52] leading-relaxed">
                      Expansive ground level floor with high ceilings, perfect for lavish welcome decor, stage setups, floral mandaps, and guest receptions.
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-transparent">
                  <Link to="/venue" className="inline-flex items-center text-xs font-bold text-[#B88E3E] hover:underline gap-1">
                    Floor Details <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* First Floor */}
              <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img src={AUTHENTIC_IMAGES[1].src} alt="First Floor AC Banquet Hall" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      First Floor
                    </h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4EFE6] text-xs font-bold text-[#B88E3E]">
                      Fully Air-Conditioned Hall
                    </span>
                    <p className="text-sm text-[#6B5C52] leading-relaxed">
                      Climate-controlled luxury banquet space with central air conditioning and elegant lighting for ceremonies and evening receptions.
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-transparent">
                  <Link to="/venue" className="inline-flex items-center text-xs font-bold text-[#B88E3E] hover:underline gap-1">
                    Floor Details <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Second Floor */}
              <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img src={AUTHENTIC_IMAGES[2].src} alt="Second Floor AC Banquet Hall" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Second Floor
                    </h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4EFE6] text-xs font-bold text-[#B88E3E]">
                      Fully Air-Conditioned Hall
                    </span>
                    <p className="text-sm text-[#6B5C52] leading-relaxed">
                      Spacious AC celebration floor for Nikah rituals, Sangeet performances, walima gatherings, and main stage programs.
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-transparent">
                  <Link to="/venue" className="inline-flex items-center text-xs font-bold text-[#B88E3E] hover:underline gap-1">
                    Floor Details <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Dedicated Dining Hall */}
              <div className="card rounded-3xl overflow-hidden bg-white border border-[#E8DEC8] space-y-4 hover:shadow-xl transition-all flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img src={AUTHENTIC_IMAGES[3].src} alt="Dedicated Dining Hall" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Dedicated Dining Hall
                    </h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4EFE6] text-xs font-bold text-[#B88E3E]">
                      Exclusive Catering Floor
                    </span>
                    <p className="text-sm text-[#6B5C52] leading-relaxed">
                      A separate dining floor designed specifically for catering service, traditional dining, and buffet setups to prevent crowd crowding.
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-transparent">
                  <Link to="/venue" className="inline-flex items-center text-xs font-bold text-[#B88E3E] hover:underline gap-1">
                    Floor Details <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Combined Venue Capacity Banner */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#2A1E17] via-[#3D2C22] to-[#2A1E17] text-[#FAF7F2] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-[#C5A059]/30">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">
                  Combined Venue Capacity
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                  Approximately 800 – 1,000 Guests
                </h3>
                <p className="text-sm text-[#D1C4B8]">
                  From grand wedding receptions to large family banquets, our multi-floor layout accommodates your entire guest list effortlessly.
                </p>
              </div>

              <div className="flex gap-3 shrink-0">
                <a
                  href="tel:+918420466636"
                  className="px-6 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-lg"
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
            {/* Visual Media Card with Authentic Uploaded Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={AUTHENTIC_IMAGES[4].src}
                  alt="Shamim Palace Banquet Entrance & Exterior"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E17]/90 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
                Warm Hospitality & Tradition
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                ABOUT SHAMIM PALACE BANQUET
              </h2>

              <p className="text-base sm:text-lg text-[#4A3B32] font-medium leading-relaxed bg-white/60 p-5 rounded-2xl border border-[#E8DEC8]">
                Shamim Palace Banquet is an elegant destination for weddings, receptions and special celebrations. We offer spacious event facilities, comfortable surroundings and warm hospitality. We welcome guests and families of every religion and community.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8DEC8]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#2A1E17] text-sm">Inclusive Atmosphere</h4>
                    <p className="text-xs text-[#6B5C52]">Welcoming guests & families of every religion and community.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#2A1E17] text-sm">Proprietor</h4>
                    <p className="text-xs text-[#6B5C52]">Md Shamim Aktar</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#2A1E17] text-sm">Mominpore Location</h4>
                    <p className="text-xs text-[#6B5C52]">22 Hossain Shah Road, Mominpore, Kolkata.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#2A1E17] text-sm">Venue Floors</h4>
                    <p className="text-xs text-[#6B5C52]">Ground, 1st AC, 2nd AC & Dedicated Dining Hall.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2A1E17] text-[#FAF7F2] text-xs font-bold uppercase tracking-wider hover:bg-[#B88E3E] transition-colors shadow-md"
                >
                  Read About Us
                </Link>
                <a
                  href="tel:+918420466636"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#B88E3E] hover:underline"
                >
                  <Phone className="w-4 h-4" /> Call +91 84204 66636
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
                Comfort & Hospitality
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                PALACE FACILITIES
              </h2>
              <p className="text-base text-[#6B5C52]">
                Providing everything necessary for a smooth, memorable celebration under one roof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4 shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold">Central Air Conditioning</h3>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  First Floor and Second Floor are equipped with high-performance air-conditioning for total comfort during events.
                </p>
              </div>

              <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4 shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold">Dedicated Dining Hall</h3>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  A separate dining space ensuring clean, organized, and uncrowded food service for all guests.
                </p>
              </div>

              <div className="card rounded-3xl p-8 bg-white border border-[#E8DEC8] space-y-4 shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#B88E3E]">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold">800–1,000 Capacity</h3>
                <p className="text-sm text-[#6B5C52] leading-relaxed">
                  Multi-floor venue capacity ideal for large weddings, receptions, walima banquets, and family functions.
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                Celebrations We Host
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                EVENTS
              </h2>
              <p className="text-base text-[#D1C4B8]">
                We host weddings, receptions, engagements, anniversaries, birthdays, family functions and corporate events.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Weddings", desc: "Grand wedding celebrations with spacious stage setups and multi-floor arrangements." },
                { title: "Receptions", desc: "Regal reception banquets with climate-controlled AC halls and dedicated dining space." },
                { title: "Engagements", desc: "Sangeet and ring ceremony celebrations with audio-visual acoustics." },
                { title: "Anniversaries", desc: "Milestone silver and golden anniversary banquets for extended family and friends." },
                { title: "Birthdays", desc: "Joyous birthday celebrations with customized seating and festive hospitality." },
                { title: "Family Functions & Corporate Events", desc: "Special family gatherings, walima banquets, and professional corporate meetings." },
              ].map((ev, idx) => (
                <div key={idx} className="p-6 rounded-3xl bg-[#2A1E17] border border-[#3D2C22] space-y-3 hover:border-[#C5A059]/40 transition-all">
                  <Calendar className="w-6 h-6 text-[#C5A059]" />
                  <h3 className="font-serif text-2xl font-bold text-white">{ev.title}</h3>
                  <p className="text-sm text-[#D1C4B8] leading-relaxed">{ev.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 6: GALLERY SHOWCASE & INTERACTIVE PHOTO VIEWER */}
      <div id="gallery" data-webild-section="GallerySection" data-webild-section-id="GallerySection-1" data-section="gallery">
        <section className="py-20 px-4 bg-[#FAF7F2] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
                Authentic Venue Media
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                GALLERY SHOWCASE
              </h2>
              <p className="text-base text-[#6B5C52]">
                Original photographs of Shamim Palace Banquet. Click on any thumbnail to preview the hall space in detail.
              </p>
            </div>

            {/* Featured Active Photograph Showcase */}
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="group relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-96 sm:h-[500px]">
                <img
                  src={AUTHENTIC_IMAGES[activePhoto].src}
                  alt={AUTHENTIC_IMAGES[activePhoto].title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E]/90 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C5A059] text-white text-[10px] font-bold uppercase tracking-widest w-fit mb-2">
                    {AUTHENTIC_IMAGES[activePhoto].category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                    {AUTHENTIC_IMAGES[activePhoto].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D1C4B8] mt-2 max-w-2xl">
                    {AUTHENTIC_IMAGES[activePhoto].description}
                  </p>
                </div>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {AUTHENTIC_IMAGES.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhoto(idx)}
                    className={`relative rounded-xl overflow-hidden h-20 border-2 transition-all ${
                      activePhoto === idx
                        ? "border-[#B88E3E] ring-2 ring-[#B88E3E]/50 scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center pt-4">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-all shadow-md"
              >
                View All Venue Photos
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 7: CONTACT, BOOKINGS & GOOGLE MAPS */}
      <div id="contact" data-webild-section="ContactSection" data-webild-section-id="ContactSection-1" data-section="contact">
        <section className="py-20 px-4 bg-[#F4EFE6] text-[#2A1E17]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
                Reservations & Enquiries
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                CONTACT & BOOKINGS
              </h2>
              <p className="text-base text-[#6B5C52]">
                Contact proprietor Md Shamim Aktar to check date availability and reserve your preferred floor space.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Contact Info Card */}
              <div className="lg:col-span-5 space-y-6 bg-white p-8 rounded-3xl border border-[#E8DEC8] shadow-lg">
                <h3 className="font-serif text-2xl font-bold text-[#2A1E17] border-b border-[#E8DEC8] pb-4">
                  SHAMIM PALACE BANQUET
                </h3>

                <div className="space-y-4 text-sm text-[#4A3B32]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#2A1E17]">Exact Address:</p>
                      <p>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#2A1E17]">Phone & WhatsApp:</p>
                      <a href="tel:+918420466636" className="text-[#B88E3E] font-bold hover:underline">
                        +91 84204 66636
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#2A1E17]">Email:</p>
                      <a href="mailto:shamimpalace22@gmail.com" className="text-[#B88E3E] hover:underline font-semibold">
                        shamimpalace22@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#2A1E17]">Owner:</p>
                      <p className="font-semibold text-[#2A1E17]">Md Shamim Aktar</p>
                    </div>
                  </div>
                </div>

                {/* Instant Buttons */}
                <div className="pt-4 border-t border-[#E8DEC8] space-y-3">
                  <p className="text-xs font-bold text-[#6B5C52] uppercase tracking-wider">
                    Instant Contact Buttons:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href="tel:+918420466636"
                      className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-colors shadow-md"
                    >
                      <Phone className="w-4 h-4" /> Call Now
                    </a>
                    <a
                      href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-colors shadow-md"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E8DEC8] shadow-lg">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#F4EFE6] text-[#B88E3E] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Enquiry Submitted Successfully!
                    </h3>
                    <p className="text-sm text-[#6B5C52] max-w-md mx-auto">
                      Thank you, {formData.name || "Guest"}. Owner Md Shamim Aktar and the Shamim Palace Banquet team will contact you shortly regarding your {formData.eventType} booking request.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-[#B88E3E] text-white text-xs font-bold uppercase tracking-wider"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                      Booking Enquiry Form
                    </h3>
                    <p className="text-xs text-[#6B5C52]">
                      Fill out your details to inquire about venue dates and reservations.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Customer Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 Mobile Number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Event Type *</label>
                        <select
                          value={formData.eventType}
                          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
                        >
                          <option value="Wedding">Wedding</option>
                          <option value="Reception">Reception</option>
                          <option value="Engagement">Engagement / Sangeet</option>
                          <option value="Anniversary">Anniversary</option>
                          <option value="Birthday">Birthday</option>
                          <option value="Family Function">Family Function</option>
                          <option value="Corporate Event">Corporate Event</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Event Date *</label>
                        <input
                          type="date"
                          required
                          value={formData.eventDate}
                          onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Guest Count *</label>
                        <select
                          value={formData.guestCount}
                          onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
                        >
                          <option value="200-500">200 – 500 Guests</option>
                          <option value="500-800">500 – 800 Guests</option>
                          <option value="800-1000">800 – 1,000 Guests</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2A1E17] mb-1">Email Address (Optional)</label>
                        <input
                          type="email"
                          placeholder="your.email@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2A1E17] mb-1">Message / Requirements</label>
                      <textarea
                        rows={3}
                        placeholder="Additional details regarding floor preferences or dining arrangements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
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

            {/* Google Maps Section */}
            <div className="pt-8 space-y-6">
              <div className="text-center space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#B88E3E]">
                  Find Our Location
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#2A1E17]">
                  GOOGLE MAPS & DIRECTIONS
                </h3>
                <p className="text-sm text-[#6B5C52]">
                  22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white h-96 w-full">
                <iframe
                  title="Shamim Palace Banquet Location Map"
                  src="https://maps.google.com/maps?q=22%20Hossain%20Shah%20Road,%20Mominpore,%20Kolkata,%20West%20Bengal,%20India&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
