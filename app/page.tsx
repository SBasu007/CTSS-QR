import Image from "next/image";

export default function Home() {
  const links = [
    {
      id: "website",
      name: "Official Website",
      url: "https://www.visualartexamination.com/",
      description: "Access our main portal for exam schedules, results, syllabi, and school affiliations.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      colorClass: "bg-blue-600/10 text-blue-600 dark:text-blue-400 border-blue-500/20 hover:bg-blue-600/20 group-hover:scale-105",
    },
    {
      id: "instagram",
      name: "Instagram Profile",
      url: "https://www.instagram.com/calcuttatalentsearchschool?igsh=MXJibTYyemcwamZ3ZQ==",
      description: "Explore our student art gallery, creative craft photos, and live workshop updates.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      colorClass: "bg-pink-600/10 text-pink-600 dark:text-pink-400 border-pink-500/20 hover:bg-pink-600/20 group-hover:scale-105",
    },
    {
      id: "facebook",
      name: "Facebook Profile",
      url: "https://www.facebook.com/share/198xQ9wxi8/",
      description: "Join our Facebook community, check out recent announcements, and stay in touch.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
      colorClass: "bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20 hover:bg-indigo-600/20 group-hover:scale-105",
    },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-slate-50 dark:bg-[#030712] transition-colors duration-300">

      {/* Soft floating background watercolor blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-900/5 blur-3xl animate-blob-1"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-amber-500/10 dark:bg-amber-800/5 blur-3xl animate-blob-2"></div>
        <div className="absolute -bottom-40 left-1/4 w-96 h-96 rounded-full bg-pink-500/10 dark:bg-pink-900/5 blur-3xl animate-blob-3"></div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-16 max-w-2xl mx-auto w-full">

        {/* Branding Profile Card */}
        <div className="w-full text-center mb-10 flex flex-col items-center">
          <div className="relative w-28 h-28 mb-5 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-yellow-500 to-blue-600 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center p-0.5">
              <Image
                src="/logo.webp"
                alt="Calcutta Talent Search School Logo"
                width={104}
                height={104}
                className="object-contain rounded-full"
                priority
              />
            </div>
          </div>

          <h1 className="text-lg min-[360px]:text-xl min-[400px]:text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight whitespace-nowrap">
            Calcutta Talent Search School
          </h1>
          <h2 className="text-base sm:text-xl font-bold text-amber-500 dark:text-amber-400 mt-1.5 uppercase tracking-wide">
            Visual Art Examination
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full mt-3 mb-2.5"></div>

          <p className="text-sm uppercase font-bold tracking-widest text-blue-600 dark:text-blue-400">
            Govt. of West Bengal Registered Society
          </p>

          <p className="text-base text-slate-600 dark:text-slate-400 mt-4 max-w-lg">
            Established in 1991. Dedicated to promoting art, craft, and creative development. We have junior, senior, and advanced level drawing examination courses as well as craft, fabric, oil & tribal design examinations.
          </p>
        </div>

        {/* Link Cards Container */}
        <div className="w-full flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-5 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md shadow-sm hover:shadow-md hover:border-amber-400/40 dark:hover:border-amber-400/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className={`p-4 rounded-xl transition-all duration-300 ${link.colorClass}`}>
                {link.icon}
              </div>
              <div className="flex-1 text-left">
                <div className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  {link.name}
                  <svg className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                  {link.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Contact Information Quick Grid */}
        <div className="w-full border-t border-slate-200/50 dark:border-slate-850 mt-12 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-xl bg-white/40 dark:bg-slate-900/30 border border-slate-200/30 dark:border-slate-800/30 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Head Office Phone</div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                +91 90077 27196 / 94325 94197
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/40 dark:bg-slate-900/30 border border-slate-200/30 dark:border-slate-800/30 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5 break-all">
                calcuttatalentsearchschool@gmail.com
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-8 border-t border-slate-200/30 dark:border-slate-800/30 text-center text-xs text-slate-400 dark:text-slate-600 bg-white/10 dark:bg-slate-950/10 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Calcutta Talent Search School. All rights reserved.</p>
        <p className="mt-1.5 text-[10px] opacity-75 max-w-md mx-auto px-4">
          Registered Society under Government of West Bengal. Office: 95, Baburam Ghosh Road, Kolkata - 700040 (Opposite Technician Studio).
        </p>
      </footer>

    </div>
  );
}
