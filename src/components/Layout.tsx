import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Mail, Menu, X, Crown, Sparkles } from "lucide-react";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Venue", href: "/venue" },
    { name: "Facilities", href: "/facilities" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      {/* Top Announcement & Quick Contact Bar */}
      <div className="bg-[#231812] text-[#E5D9C5] text-xs py-2 px-4 border-b border-[#3D2C22]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1.5 text-[#C5A059]">
              <MapPin className="w-3.5 h-3.5" />
              <span>22 Hossain Shah Road, Mominpore, Kolkata</span>
            </span>
            <span className="hidden sm:inline-block text-[#5A473C]">•</span>
            <span className="flex items-center gap-1.5 text-[#E5D9C5]">
              <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
              <a href="mailto:shamimpalace22@gmail.com" className="hover:text-[#C5A059] transition-colors">
                shamimpalace22@gmail.com
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#A8988D]">Capacity: 800–1,000 Guests</span>
            <span className="text-[#5A473C]">•</span>
            <a
              href="tel:+918420466636"
              className="flex items-center gap-1 font-semibold text-[#C5A059] hover:underline"
            >
              <Phone className="w-3 h-3" />
              +91 84204 66636
            </a>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DEC8] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo & Tagline */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#B88E3E] via-[#D4AF37] to-[#F4EFE6] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#2A1E17] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#C5A059]" />
              </div>
            </div>
            <div>
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#2A1E17] group-hover:text-[#B88E3E] transition-colors">
                SHAMIM PALACE
              </span>
              <span className="block text-[10px] tracking-[0.25em] uppercase font-medium text-[#B88E3E]">
                Luxury Banquet & Celebration Venue
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm tracking-wide font-medium transition-all duration-200 relative py-1 ${
                    isActive
                      ? "text-[#B88E3E] font-semibold"
                      : "text-[#2A1E17] hover:text-[#B88E3E]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#B88E3E] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918420466636"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#B88E3E] text-[#B88E3E] text-xs font-semibold hover:bg-[#B88E3E] hover:text-white transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>

            <a
              href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE57] transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              WhatsApp
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B88E3E] text-white text-xs font-semibold hover:bg-[#99732F] transition-all shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Book Venue
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#2A1E17] hover:bg-[#F4EFE6] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DEC8] bg-[#FAF7F2] px-4 py-6 space-y-4 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === link.href
                      ? "bg-[#F4EFE6] text-[#B88E3E] font-semibold"
                      : "text-[#2A1E17] hover:bg-[#F4EFE6] hover:text-[#B88E3E]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E8DEC8] flex flex-col gap-2">
              <a
                href="tel:+918420466636"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#B88E3E] text-[#B88E3E] font-semibold text-sm"
              >
                <Phone className="w-4 h-4" />
                Call +91 84204 66636
              </a>
              <a
                href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#25D366] text-white font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                WhatsApp Enquiry
              </a>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#B88E3E] text-white font-semibold text-sm"
              >
                <Sparkles className="w-4 h-4" />
                Book Venue Enquiry
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content View */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Grand Luxury Footer */}
      <footer className="bg-[#1F150E] text-[#FAF7F2] border-t border-[#3D2C22] relative overflow-hidden">
        {/* Subtle Decorative Gold Line */}
        <div className="h-1 bg-gradient-to-r from-[#B88E3E] via-[#F4EFE6] to-[#B88E3E]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1: Brand Info & Owner Statement */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Crown className="w-6 h-6 text-[#C5A059]" />
                <span className="font-serif text-2xl font-bold tracking-wider text-[#FAF7F2]">
                  SHAMIM PALACE
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-medium">
                Luxury Banquet & Celebration Venue
              </p>
              <p className="text-sm text-[#D1C4B8] leading-relaxed">
                Where Grand Celebrations Become Beautiful Memories. An elegant, five-star destination in Kolkata for weddings, receptions, and special gatherings.
              </p>
              <div className="pt-2 border-t border-[#3D2C22] text-xs text-[#A8988D]">
                <p>Owner: <span className="text-[#C5A059] font-semibold">Md Shamim Aktar</span></p>
                <p className="mt-1">Warm hospitality welcoming all religions and communities.</p>
              </div>
            </div>

            {/* Column 2: Venue Highlights */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#C5A059] border-b border-[#3D2C22] pb-2">
                Venue Layout
              </h4>
              <ul className="space-y-2.5 text-sm text-[#D1C4B8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">•</span>
                  <span><strong>Ground Floor:</strong> Spacious Grand Hall</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">•</span>
                  <span><strong>First Floor:</strong> Fully AC Banquet Hall</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">•</span>
                  <span><strong>Second Floor:</strong> Fully AC Banquet Hall</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">•</span>
                  <span><strong>Dining:</strong> Dedicated Dining Hall</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">•</span>
                  <span><strong>Capacity:</strong> 800 – 1,000 Guests</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Navigation Links */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#C5A059] border-b border-[#3D2C22] pb-2">
                Explore Palace
              </h4>
              <ul className="space-y-2 text-sm text-[#D1C4B8]">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-[#C5A059]">›</span> {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Location & Contact */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#C5A059] border-b border-[#3D2C22] pb-2">
                Contact & Booking
              </h4>
              <div className="space-y-3 text-sm text-[#D1C4B8]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                  <span>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <a href="tel:+918420466636" className="hover:text-[#C5A059]">
                    +91 84204 66636
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <a
                    href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet..."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#25D366]"
                  >
                    WhatsApp Enquiries
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <a href="mailto:shamimpalace22@gmail.com" className="hover:text-[#C5A059]">
                    shamimpalace22@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <a
                  href="tel:+918420466636"
                  className="flex-1 text-center py-2 px-3 rounded bg-[#B88E3E] text-white text-xs font-semibold hover:bg-[#99732F] transition-colors"
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 px-3 rounded bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE57] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#3D2C22] flex flex-col sm:flex-row items-center justify-between text-xs text-[#A8988D] gap-4">
            <p>© 2026 SHAMIM PALACE BANQUET. All rights reserved.</p>
            <p>22 Hossain Shah Road, Mominpore, Kolkata • Owner: Md Shamim Aktar</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
