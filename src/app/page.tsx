"use client";

import { useEffect, useState } from "react";

type HeroSlide = {
  id: string;
  country: string;
  heading: string;
  subtext: string;
  cta: string;
  bgColor: string;
};

type Country = {
  id: string;
  name: string;
  label: string;
  top: string;
  left: string;
};

type University = {
  id: string;
  name: string;
  logo: string;
  country: string;
  rank: string;
};

type Testimonial = {
  id: string;
  name: string;
  initials: string;
  review: string;
  destination: string;
  university: string;
};

const heroSlides: HeroSlide[] = [
  {
    id: "uk",
    country: "🇬🇧 United Kingdom",
    heading: "Your Gateway to world-class Education",
    subtext: "Study at Oxford, Cambridge, Imperial College and more. IELTS coaching + Full application support.",
    cta: "Explore UK Universities",
    bgColor: "from-blue-700 via-blue-600 to-indigo-700",
  },
  {
    id: "usa",
    country: "🇺🇸 United States",
    heading: "Build your Future in America",
    subtext: "Harvard, Stanford, MIT, and 4000+ top-ranked institutions. Complete end-to-end guidance.",
    cta: "Discover US Opportunities",
    bgColor: "from-slate-800 via-slate-700 to-blue-800",
  },
  {
    id: "canada",
    country: "🇨🇦 Canada",
    heading: "Study + Work + Settle Pathway",
    subtext: "Toronto, UBC, McGill - Perfect for students seeking affordable, quality education with post-study work visas.",
    cta: "Start Your Canada Journey",
    bgColor: "from-red-700 via-red-600 to-slate-800",
  },
  {
    id: "australia",
    country: "🇦🇺 Australia",
    heading: "Sunny Skies & Academic Excellence",
    subtext: "Melbourne, Sydney - Experience world-class education with amazing quality of life and career prospects.",
    cta: "Explore Australia",
    bgColor: "from-yellow-600 via-amber-700 to-blue-800",
  },
  {
    id: "germany",
    country: "🇩🇪 Germany",
    heading: "Affordable Quality Education",
    subtext: "Tuition-free or low-cost studies at top universities. No language barrier, diverse career opportunities.",
    cta: "Learn About Germany",
    bgColor: "from-slate-900 via-slate-800 to-slate-700",
  },
];

const mapCountries: Country[] = [
  {
    id: "united-kingdom",
    name: "UK",
    label: "Study in UK",
    top: "19.5%",
    left: "49.1%",
  },
  {
    id: "canada",
    name: "Canada",
    label: "Study in Canada",
    top: "18.8%",
    left: "20.6%",
  },
  {
    id: "australia",
    name: "Australia",
    label: "Study in Australia",
    top: "64%",
    left: "86.9%",
  },
  {
    id: "united-states",
    name: "USA",
    label: "Study in USA",
    top: "28.4%",
    left: "22.8%",
  },
  {
    id: "germany",
    name: "Germany",
    label: "Study in Germany",
    top: "21.7%",
    left: "52.8%",
  },
];

const universities: University[] = [
  { id: "1", name: "Oxford", logo: "�️", country: "UK", rank: "#1 QS 2024" },
  { id: "2", name: "Cambridge", logo: "🎓", country: "UK", rank: "#2 QS 2024" },
  { id: "3", name: "Harvard", logo: "🔬", country: "USA", rank: "#3 QS 2024" },
  { id: "4", name: "Stanford", logo: "🚀", country: "USA", rank: "#5 QS 2024" },
  { id: "5", name: "MIT", logo: "⚙️", country: "USA", rank: "#8 QS 2024" },
  { id: "6", name: "University of Melbourne", logo: "🌟", country: "Australia", rank: "#37 QS 2024" },
];

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    initials: "PS",
    review: "Vidya Maanya team's personalized approach helped me secure admission to Oxford with a £15,000 scholarship. Their IELTS coaching was instrumental in achieving 8.5 band.",
    destination: "United Kingdom",
    university: "University of Oxford",
  },
  {
    id: "2",
    name: "Arjun Singh",
    initials: "AS",
    review: "From IELTS preparation to visa approval, the entire process was seamless. Got my Student Visa approved in just 3 weeks. Highly professional team!",
    destination: "Canada",
    university: "University of Toronto",
  },
  {
    id: "3",
    name: "Ritika Patel",
    initials: "RP",
    review: "I couldn't have asked for better guidance. Now studying Computer Science at Stanford with a full assistantship. Thanks to their expert mentorship!",
    destination: "United States",
    university: "Stanford University",
  },
  {
    id: "4",
    name: "Vikram Kumar",
    initials: "VK",
    review: "The visa and application support was exceptional. Successfully got admission to University of Melbourne with admission scholarship worth AUD $25,000.",
    destination: "Australia",
    university: "University of Melbourne",
  },
  {
    id: "5",
    name: "Aisha Khan",
    initials: "AK",
    review: "Outstanding counseling for Germany. Got into TU Munich with zero tuition fee. The entire process was transparent and stress-free.",
    destination: "Germany",
    university: "Technical University of Munich",
  },
];

const countrySequence = mapCountries.map((country) => country.id);

export default function Home() {
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [activeCountryId, setActiveCountryId] = useState(mapCountries[0].id);
  const [isPausedMap, setIsPausedMap] = useState(false);
  const [destinationSlideIndex, setDestinationSlideIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPausedUni, setIsPausedUni] = useState(false);

  // Hero carousel auto-rotate
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(heroTimer);
  }, []);

  // Map country auto-rotate
  useEffect(() => {
    if (isPausedMap) return;

    const mapTimer = window.setTimeout(() => {
      setActiveCountryId((currentCountryId) => {
        const currentIndex = countrySequence.findIndex((countryId) => countryId === currentCountryId);
        const nextIndex = (currentIndex + 1) % countrySequence.length;
        return countrySequence[nextIndex];
      });
    }, 3000);

    return () => window.clearTimeout(mapTimer);
  }, [activeCountryId, isPausedMap]);

  // Destinations carousel auto-rotate
  useEffect(() => {
    const destTimer = setInterval(() => {
      setDestinationSlideIndex((prev) => (prev + 1) % 6);
    }, 4800);
    return () => clearInterval(destTimer);
  }, []);

  // Testimonials carousel auto-rotate
  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(testimonialTimer);
  }, []);


  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-slate-950">
      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200/50">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2">
            <span className="font-light text-slate-600 tracking-wider text-2xl">Vidya Maanya</span>
          </div>

          <div className="hidden items-center gap-8 text-xs font-medium text-slate-600 lg:flex">
            <a className="transition-colors duration-200 hover:text-slate-950" href="#destinations">
              Destinations
            </a>
            <a className="transition-colors duration-200 hover:text-slate-950" href="#services">
              Services
            </a>
            <a className="transition-colors duration-200 hover:text-slate-950" href="#universities">
              Universities
            </a>
            <a className="transition-colors duration-200 hover:text-slate-950" href="#testimonials">
              Testimonials
            </a>
            <a
              href="#consultation"
              className="rounded-md bg-blue-600 text-white px-4 py-2 transition duration-300 hover:bg-blue-700 text-xs"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* HERO CAROUSEL SECTION */}
      <section id="hero" className="relative w-full overflow-hidden bg-white pt-16">
        <div className="relative w-full" style={{ height: "500px" }}>
          {/* Carousel Container */}
          {heroSlides.map((slide, idx) => {
            const isActive = idx === heroSlideIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isActive ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              >
                {/* Background with gradient */}
                <div
                  className={`relative h-full w-full bg-linear-to-br ${slide.bgColor} overflow-hidden`}
                >
                  {/* Grid overlay pattern */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05))] bg-size-[60px_60px]" />

                  {/* Content */}
                  <div className="relative h-full flex items-center justify-center px-5 sm:px-8 lg:px-10">
                    <div className="max-w-2xl text-center text-white">
                      <p className="text-sm font-semibold tracking-widest uppercase mb-3 opacity-90">{slide.country}</p>
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                        {slide.heading}
                      </h1>
                      <p className="text-base sm:text-lg opacity-90 mb-8 max-w-xl mx-auto">
                        {slide.subtext}
                      </p>
                      <button className="bg-white text-slate-900 px-6 py-2.5 rounded-md font-semibold text-sm transition duration-300 hover:bg-slate-100 hover:-translate-y-0.5 shadow-lg hover:shadow-xl">
                        {slide.cta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Left Arrow Button */}
          <button
            onClick={() => setHeroSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/50 flex items-center justify-center text-white text-xl transition duration-300"
            aria-label="Previous slide"
          >
            ❮
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/50 flex items-center justify-center text-white text-xl transition duration-300"
            aria-label="Next slide"
          >
            ❯
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setHeroSlideIndex(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === heroSlideIndex
                    ? "h-2 w-8 bg-white"
                    : "h-2 w-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative w-full py-16 bg-linear-to-b from-white via-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
            {[
              { stat: "500+", label: "Partner Universities", desc: "Worldwide" },
              { stat: "92%", label: "Visa Success Rate", desc: "Industry leading" },
              { stat: "15,000+", label: "Students Guided", desc: "Since 2015" },
            ].map((item, idx) => (
              <div key={idx} className="text-center relative">
                {idx > 0 && (
                  <div className="hidden md:block absolute left-0 top-1/2 w-px h-20 bg-linear-to-b from-transparent via-slate-300 to-transparent -translate-y-1/2 -translate-x-1/2" />
                )}
                <div className="mb-2">
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">{item.stat}</div>
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER UNIVERSITIES SECTION */}
      <section id="universities" className="relative w-full py-20 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Partner Network</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Top Universities We Partner With</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Access to world's best institutions with guaranteed placement support</p>
          </div>

          {/* University Logo Carousel */}
          <div className="relative overflow-hidden" onMouseEnter={() => setIsPausedUni(true)} onMouseLeave={() => setIsPausedUni(false)}>
            <div
              className="flex items-center gap-6 py-2 w-max"
              style={{
                animation: "partner-marquee 22s linear infinite",
                animationPlayState: isPausedUni ? "paused" : "running",
              }}
            >
              {[...universities, ...universities].map((uni, idx) => (
                <div key={`${uni.id}-${idx}`} className="group shrink-0 w-32 text-center transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="w-24 h-24 mx-auto rounded-lg bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center text-3xl border-2 border-slate-200 group-hover:border-blue-400 group-hover:shadow-lg transition-all duration-300 filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100">
                    {uni.logo}
                  </div>
                  <h4 className="font-semibold text-xs text-slate-900 mb-0.5 mt-2">{uni.name}</h4>
                  <p className="text-xs text-blue-600 font-medium">{uni.rank}</p>
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-linear-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-linear-to-l from-white to-transparent" />
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section id="destinations-map" className="relative w-full py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Global Reach</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">
            Study Destinations Across the Globe
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            We have a strong presence in all major study destinations
          </p>
        </div>

        {/* Full-width map */}
        <div id="map" className="relative w-full mx-auto max-w-6xl px-5 sm:px-8 lg:px-10" style={{ height: "450px" }}>
          <div className="absolute inset-0 rounded-xl overflow-hidden border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
            <img
              src="/world%20(1).svg"
              alt="World map"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.12)_100%)]" />
          </div>

          {/* Country Pins */}
          <div className="absolute inset-0 z-20">
            {mapCountries.map((country) => {
              const isActive = activeCountryId === country.id;
              return (
                <button
                  key={country.id}
                  type="button"
                  aria-label={country.name}
                  onPointerEnter={() => {
                    setActiveCountryId(country.id);
                    setIsPausedMap(true);
                  }}
                  onPointerLeave={() => setIsPausedMap(false)}
                  onFocus={() => {
                    setActiveCountryId(country.id);
                    setIsPausedMap(true);
                  }}
                  onBlur={() => setIsPausedMap(false)}
                  onClick={() => {
                    setActiveCountryId(country.id);
                    setIsPausedMap(true);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    top: country.top,
                    left: country.left,
                  }}
                >
                  <span
                    className={`absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-100 bg-red-500 shadow-[0_0_0_10px_rgba(239,68,68,0.12)] transition duration-500 ${
                      isActive ? "scale-125 opacity-100" : "scale-80 opacity-60"
                    }`}
                  />
                  <span
                    className={`absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-300/40 transition duration-700 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                  />
                  <div
                    className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full transition-all duration-500 ease-out px-3 py-1.5 -mt-1 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  >
                    <div className="whitespace-nowrap text-xs font-bold text-slate-900 drop-shadow-[0_2px_4px_rgba(255,255,255,0.95)]">
                      {country.label}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="relative w-full py-20 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">What We Offer</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Comprehensive Services</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Complete support from exam preparation to university enrollment</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "IELTS Coaching", icon: "📖", desc: "Expert trainers, proven curriculum" },
              { title: "University Selection", icon: "🎯", desc: "Personalized recommendations" },
              { title: "Application Support", icon: "📝", desc: "Statement & essay guidance" },
              { title: "Visa & Travel", icon: "✈️", desc: "Complete visa assistance" },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-xl border border-slate-200 bg-white/50 shadow-[0_4px_12px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:border-blue-200 hover:-translate-y-1 text-center"
              >
                <div className="text-2xl mb-3 transition-transform duration-300 group-hover:scale-125 flex justify-center">{service.icon}</div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">{service.title}</h3>
                <p className="text-xs text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section id="country-destinations" className="relative w-full py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Study Abroad</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Popular Destinations</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Choose from our most sought-after study destinations</p>
          </div>

          {/* Destinations Carousel */}
          <div className="relative flex items-center justify-center">
            {/* Left Arrow */}
            <button
              onClick={() => setDestinationSlideIndex((prev) => (prev - 1 + 6) % 6)}
              className="absolute left-0 z-20 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white text-xl transition duration-300"
              aria-label="Previous destination"
            >
              ❮
            </button>

            {/* Carousel Container */}
            <div className="w-full overflow-hidden">
              <div className="flex items-center justify-center gap-6 py-8">
                {[...Array(3)].map((_, i) => {
                  const destData = [
                    { name: "United Kingdom", emoji: "🇬🇧", color: "from-blue-500 to-blue-700", students: "3,200+ students", rank: "#1 Destination" },
                    { name: "United States", emoji: "🇺🇸", color: "from-slate-700 to-blue-800", students: "2,800+ students", rank: "#2 Destination" },
                    { name: "Canada", emoji: "🇨🇦", color: "from-red-500 to-red-700", students: "1,900+ students", rank: "Best Value" },
                    { name: "Australia", emoji: "🇦🇺", color: "from-yellow-500 to-amber-700", students: "1,500+ students", rank: "Work + Study" },
                    { name: "Germany", emoji: "🇩🇪", color: "from-slate-800 to-slate-900", students: "900+ students", rank: "Low Cost" },
                    { name: "Singapore", emoji: "🇸🇬", color: "from-red-600 to-slate-800", students: "600+ students", rank: "Tech Hub" },
                  ];
                  const idx = (destinationSlideIndex + i - 1 + 6) % 6;
                  const dest = destData[idx];
                  const isCenter = i === 1;
                  
                  return (
                    <div
                      key={idx}
                      className={`shrink-0 transition-all duration-700 ease-out will-change-transform ${isCenter ? "w-80 h-120 scale-100 opacity-100" : "w-56 h-96 scale-90 opacity-55"}`}
                    >
                      <div className="relative h-full rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.1)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.15)] transition-shadow duration-500">
                        {/* Background */}
                        <div className={`absolute inset-0 bg-linear-to-br ${dest.color}`} />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col justify-between p-6">
                          <div>
                            <div className="text-5xl mb-3">{dest.emoji}</div>
                            <h3 className="text-2xl font-bold text-white mb-2">{dest.name}</h3>
                            <p className="text-sm text-white/90">{dest.students}</p>
                          </div>
                          <span className="text-sm bg-white/20 text-white px-3 py-1 rounded-lg w-fit font-semibold">{dest.rank}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => setDestinationSlideIndex((prev) => (prev + 1) % 6)}
              className="absolute right-0 z-20 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white text-xl transition duration-300"
              aria-label="Next destination"
            >
              ❯
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="relative w-full py-20 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Success Stories</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Student Testimonials</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Real stories from students who achieved their dreams</p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative flex items-center">
            {/* Left Arrow */}
            <button
              onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 z-20 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white text-xl transition duration-300"
              aria-label="Previous testimonial"
            >
              ❮
            </button>

            {/* Carousel Container */}
            <div className="w-full overflow-hidden px-16">
              <div className="flex gap-6 py-4">
                {[0, 1, 2].map((offset) => {
                  const testimonial = testimonials[(testimonialIndex + offset) % testimonials.length];
                  return (
                  <div
                    key={testimonial.id}
                    className="shrink-0 w-80 p-6 rounded-xl border border-slate-200 bg-white/50 shadow-[0_4px_12px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-500 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex flex-col"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                        {testimonial.initials}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-slate-950">{testimonial.name}</h4>
                        <p className="text-xs text-slate-500">{testimonial.university}</p>
                      </div>
                    </div>
                    <p className="text-slate-700 text-sm italic mb-4 grow leading-relaxed">"{testimonial.review}"</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                      <span className="text-xs font-semibold text-blue-600">{testimonial.destination}</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-xs">⭐</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
              className="absolute right-0 z-20 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white text-xl transition duration-300"
              aria-label="Next testimonial"
            >
              ❯
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="relative w-full py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Why Vidya Maanya</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Why Choose Us?</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Trusted by thousands of students worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Expert Mentors", desc: "IIT/NIT alumni & international education consultants with 15+ years experience", icon: "🎓" },
              { title: "Proven Track Record", desc: "92% visa success rate & 500+ university partnerships globally", icon: "📊" },
              { title: "Personalized Approach", desc: "One-on-one counseling tailored to your profile & aspirations", icon: "🎯" },
              { title: "End-to-End Support", desc: "From IELTS prep to settlement assistance in your destination country", icon: "🚀" },
              { title: "Affordable & Transparent", desc: "No hidden fees, clear pricing, flexible payment options available", icon: "💰" },
              { title: "Award Winning", desc: "Recognized as Best Education Consultancy 2023 by industry leaders", icon: "🏆" },
            ].map((item, idx) => (
              <div key={idx} className="group p-6 rounded-xl border border-slate-200 bg-white/50 shadow-[0_4px_12px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:border-blue-200 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="text-3xl shrink-0">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-950 mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="consultation" className="relative w-full py-20 bg-linear-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Next Step</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">Start Your Journey Today</h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">Book a free 30-minute consultation with our educational experts</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-5">
              <div className="p-6 rounded-xl border border-slate-200 bg-white/80 shadow-[0_4px_12px_rgba(15,23,42,0.04)]">
                <div className="flex items-start gap-4">
                  <div className="text-xl">📞</div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-950 mb-1">Phone Number</h3>
                    <p className="text-xs text-slate-600">+91 (11) 4567-8901</p>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-white/80 shadow-[0_4px_12px_rgba(15,23,42,0.04)]">
                <div className="flex items-start gap-4">
                  <div className="text-xl">📍</div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-950 mb-1">Office Address</h3>
                    <p className="text-xs text-slate-600">Plot No. 456, Tech Park, Delhi - 110088</p>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-white/80 shadow-[0_4px_12px_rgba(15,23,42,0.04)]">
                <div className="flex items-start gap-4">
                  <div className="text-xl">✉️</div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-950 mb-1">Email Address</h3>
                    <p className="text-xs text-slate-600">hello@vidyamaanya.com</p>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-white/80 shadow-[0_4px_12px_rgba(15,23,42,0.04)]">
                <div className="flex items-start gap-4">
                  <div className="text-xl">⏰</div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-950 mb-1">Business Hours</h3>
                    <p className="text-xs text-slate-600">Mon - Sat: 9 AM - 6 PM | Sun: By Appointment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-8 rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-2 uppercase tracking-wide">Full Name</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm transition duration-200" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-2 uppercase tracking-wide">Email</label>
                  <input type="email" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm transition duration-200" placeholder="Your email" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-2 uppercase tracking-wide">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm transition duration-200" placeholder="Your phone number" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-2 uppercase tracking-wide">Target Destination</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm transition duration-200">
                    <option>Select destination</option>
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Germany</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold py-2.5 rounded-lg transition duration-300 hover:shadow-[0_12px_30px_rgba(59,130,246,0.3)] hover:-translate-y-0.5 text-sm mt-6">
                  Book Free Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative w-full bg-slate-900 text-slate-400 pt-16 pb-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8 pb-8 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-bold text-white text-base">Vidya Maanya</span>
              </div>
              <p className="text-xs text-slate-500">Your trusted partner in global education & career dreams.</p>
            </div>
            {[
              { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
              { title: "Services", links: ["IELTS Coaching", "Counseling", "Visa Support", "Scholarships"] },
              { title: "Destinations", links: ["UK", "USA", "Canada", "Australia"] },
              { title: "Resources", links: ["Guide", "FAQs", "Reviews", "Contact"] },
            ].map((col, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, lidx) => (
                    <li key={lidx}>
                      <a href="#" className="text-xs text-slate-500 hover:text-white transition duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500 text-center sm:text-left">&copy; 2026 Vidya Maanya. All rights reserved.</p>
            <div className="flex gap-4">
              {[
                { name: "LinkedIn", emoji: "💼", url: "#" },
                { name: "Twitter", emoji: "𝕏", url: "#" },
                { name: "Facebook", emoji: "👍", url: "#" },
                { name: "Instagram", emoji: "📸", url: "#" },
              ].map((social) => (
                <a key={social.name} href={social.url} className="text-slate-400 hover:text-white transition text-lg" title={social.name}>
                  {social.emoji}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes partner-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </main>
  );
}











