import { useState } from "react";
import { Phone, MessageCircle, MapPin, Mail, ShieldCheck, CheckCircle2, Clock, Sparkles } from "lucide-react";

export default function ContactPage() {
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
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88E3E]">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            CONTACT & VENUE BOOKING
          </h1>
          <p className="text-base text-[#6B5C52]">
            Enquire date availability, schedule a venue tour, or speak directly with proprietor Md Shamim Aktar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Business Details & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-[#E8DEC8] shadow-lg space-y-6">
              <h2 className="font-serif text-2xl font-bold border-b border-[#E8DEC8] pb-4">
                SHAMIM PALACE BANQUET
              </h2>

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
                    <a href="mailto:shamimpalace22@gmail.com" className="text-[#B88E3E] font-semibold hover:underline">
                      shamimpalace22@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#2A1E17]">Owner / Proprietor:</p>
                    <p className="text-[#2A1E17] font-semibold">Md Shamim Aktar</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B88E3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#2A1E17]">Office Hours:</p>
                    <p>Monday – Sunday: 10:00 AM – 9:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Functional Action Buttons */}
              <div className="pt-4 border-t border-[#E8DEC8] space-y-3">
                <p className="text-xs font-bold text-[#6B5C52] uppercase tracking-wider">
                  Direct Contact Buttons:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+918420466636"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#B88E3E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#99732F] transition-all shadow-md"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href="https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1EBE57] transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Capacity Highlight Box */}
            <div className="p-6 rounded-3xl bg-[#2A1E17] text-[#FAF7F2] border border-[#C5A059]/40 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                Venue Details
              </span>
              <p className="font-serif text-xl font-bold">800 – 1,000 Guests Combined Capacity</p>
              <p className="text-xs text-[#D1C4B8]">
                Ground Floor + 1st AC Floor + 2nd AC Floor + Dedicated Dining Hall.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E8DEC8] shadow-lg">
            {formSubmitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#F4EFE6] text-[#B88E3E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#2A1E17]">
                  Booking Enquiry Received!
                </h3>
                <p className="text-sm text-[#6B5C52] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name || "Valued Guest"}</strong>. Owner Md Shamim Aktar and our event team will review your requested date and reach out to you directly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-8 py-3 rounded-full bg-[#B88E3E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#99732F] transition-colors mt-4"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#2A1E17]">
                    Event Date Booking Enquiry
                  </h3>
                  <p className="text-xs text-[#6B5C52] mt-1">
                    Fill out your event details below to check venue availability and receive booking terms.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 Phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="shamimpalace22@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Event Type *
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                      Guest Count *
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E] bg-white"
                    >
                      <option value="200-500">200 – 500 Guests</option>
                      <option value="500-800">500 – 800 Guests</option>
                      <option value="800-1000">800 – 1,000 Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2A1E17] mb-1">
                    Special Demands / Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide additional details regarding floor preferences, catering or stage decor..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#B88E3E] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#99732F] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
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
              Location & Access
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A1E17]">
              GOOGLE MAPS LOCATION
            </h2>
            <p className="text-sm text-[#6B5C52]">
              22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white h-96 w-full">
            <iframe
              title="Shamim Palace Banquet Google Maps Location"
              src="https://maps.google.com/maps?q=22%20Hossain%20Shah%20Road,%20Mominpore,%20Kolkata,%20West%20Bengal,%20India&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
