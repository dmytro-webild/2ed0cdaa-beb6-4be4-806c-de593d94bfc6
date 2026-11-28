import Media from "@/components/kit/Media";

export default function GalleryPage() {
  const galleryItems = [
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/statement-1600.webp", title: "Main Palace Entrance & Lobby", category: "Lobby" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-serena-1600.webp", title: "Ground Floor Grand Hall", category: "Banquet Hall" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-del-sol-1600.webp", title: "First Floor AC Banquet Space", category: "AC Hall" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-andalucia-1600.webp", title: "Second Floor AC Celebration Space", category: "AC Hall" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/the-meridian-1600.webp", title: "Dedicated Dining Hall", category: "Dining Space" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/villa-blanca-1600.webp", title: "Stage Lighting & Mandap Setup", category: "Decor" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/casa-dorada-1600.webp", title: "Evening Reception Ambiance", category: "Illumination" },
    { src: "https://storage.googleapis.com/webild/default/templates/luxury-real-estate/cta-bg-1600.webp", title: "Night View of Shamim Palace", category: "Exterior" },
  ];

  return (
    <div className="bg-[#FAF7F2] text-[#2A1E17] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E3E]">
            Visual Experience
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold">
            PALACE GALLERY
          </h1>
          <p className="text-base text-[#6B5C52]">
            Explore the architectural elegance, multi-floor banquet halls, and dedicated dining space of Shamim Palace Banquet in Kolkata.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden shadow-lg border border-[#E8DEC8] h-72 cursor-pointer"
            >
              <Media
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F150E]/90 via-[#1F150E]/30 to-transparent flex flex-col justify-end p-5 transition-opacity">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
