import { useState, useEffect } from "react";
import { motion } from "framer-motion";
export default function PortfolioWebsite() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const [showContact, setShowContact] = useState(false);
  const longFormat = [
    {
      title: "Cinematic Travel & Lifestyle Edit",
      link: "https://www.youtube.com/watch?si=piuPyAgboXN1twBo&v=zq2OZ6b-2mE&feature=youtu.be",
      thumbnail: "https://img.youtube.com/vi/zq2OZ6b-2mE/maxresdefault.jpg",
    },
    {
      title: "Professional Documentary Style Edit",
      link: "https://www.youtube.com/watch?si=wDIdkLXipY6FmFsy&v=sp9YRI2ekGk&feature=youtu.be",
      thumbnail: "https://img.youtube.com/vi/sp9YRI2ekGk/hqdefault.jpg",
    },
    {
      title: "Creative Narrative Video Production",
      link: "https://www.youtube.com/watch?si=SNbAQIHYL89glcyD&v=So5SST3b9oM&feature=youtu.be",
      thumbnail: "https://img.youtube.com/vi/So5SST3b9oM/maxresdefault.jpg",
    },
    {
      title: "Commercial Cinematic Showcase",
      link: "https://www.youtube.com/watch?v=fuf4czyLSkY&ab_channel=RitchMalkamRoss",
      thumbnail: "https://img.youtube.com/vi/fuf4czyLSkY/maxresdefault.jpg",
    },
    {
      title: "Advanced Long-form Editing Workflow",
      link: "https://youtu.be/9Ew_2hKzqUM?si=xitDgtSyb-amhTvO",
      thumbnail: "https://img.youtube.com/vi/9Ew_2hKzqUM/maxresdefault.jpg",
    },
  ];

  const shortFormat = [
    {
      title: "High Retention YouTube Short",
      link: "https://www.youtube.com/shorts/xizdQFr2gjM",
      thumbnail: "/cube-bike-short-thumb.jpg",
    },
    {
      title: "Instagram Viral Reel Edit",
      link: "https://www.instagram.com/reel/DVyiobFAZ8K/?igsh=YzJobzl0ejR0bGJz",
      thumbnail: "/instagram-viral-reel-thumb.jpg",
    },
    {
      title: "Cinematic Social Media Reel",
      link: "https://www.instagram.com/reel/DLxFQ9TBhdR/?igsh=MXAxazN4cG85YmlscA==",
      thumbnail: "/cinematic-social-reel-thumb.jpg",
    },
    {
      title: "Fast-paced Reel Editing Showcase",
      link: "https://www.instagram.com/reel/DU54G86EvgN/?igsh=bXp1cm85bG5wZDFz",
      thumbnail: "/fast-paced-reel-thumb.jpg",
    },
    {
      title: "Dynamic Shorts Editing Style",
      link: "https://youtube.com/shorts/RO7Nwllhq94?si=1xbmjVgekk-PDyPZ",
      thumbnail: "/dynamic-shorts-thumb.jpg",
    },
    {
      title: "Cinematic Vertical Reel",
      link: "https://www.instagram.com/reel/Cv-SQ8TAtRk/?igsh=MXFxbmJwOHV2bnQ2ag==",
      thumbnail: "/cinematic-vertical-reel-thumb.jpg",
    },
    {
      title: "Motion Graphics & Stylized Edit",
      link: "https://www.dropbox.com/scl/fi/nyvq15wcu7z19i295ulum/out-final.mp4?rlkey=1xco0dzi2ts1vf2f2k6qz6ey7&st=0b0qn8rj&dl=0",
      thumbnail: "/motion-graphics-thumb.jpg",
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black text-white px-6 py-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Ritch Malkam Ross
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Freelance Video Editor specializing in cinematic storytelling,
            high-retention social media content, reels, shorts, and branded
            visual experiences.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <div className="relative min-w-[260px] h-[56px] flex items-center justify-center">
              <button
                onClick={() => setShowContact(!showContact)}
                className={`absolute w-full h-full flex items-center justify-center bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-3 rounded-2xl font-medium transition-all duration-500 hover:scale-105 ${showContact ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`}
              >
                Contact Me
              </button>

              {showContact && (
              <div
                onClick={() => setShowContact(false)}
                className="absolute cursor-pointer bg-gradient-to-br from-red-950/70 to-black/90 border border-red-500/30 px-6 py-4 rounded-2xl text-center backdrop-blur-md transition-all duration-500 animate-in fade-in zoom-in w-full h-full shadow-2xl shadow-red-900/20 hover:scale-[0.98] flex flex-col items-center justify-center"
              >
                <a
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowContact(false);
                  }}
                  href="tel:+917356780529"
                  className="block text-sm text-gray-300 mb-2 hover:text-red-300 transition text-center"
                >
                  📞 +91 7356780529
                </a>

                <a
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowContact(false);
                  }}
                  href="mailto:ritchr83@gmail.com"
                  className="block text-sm text-gray-300 hover:text-red-300 transition text-center"
                >
                  ✉️ ritchr83@gmail.com
                </a>
              </div>
            )}
            </div>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-semibold">Long Format Edits</h2>
              <p className="text-gray-300 mt-2">
                Cinematic storytelling, pacing, narrative structure and advanced
                editing workflows.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {longFormat.map((video, index) => (
              <a
                key={index}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-red-950/40 to-black/70 border border-red-500/20 rounded-3xl overflow-hidden hover:border-red-500/50 hover:-translate-y-1 transition duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-contain bg-black group-hover:scale-105 transition duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-medium mb-2 group-hover:text-red-300 transition">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Click to watch the full video project.
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-semibold">Short Format Edits</h2>
              <p className="text-gray-300 mt-2">
                Viral edits, reels, short-form storytelling, motion pacing and
                social-first content.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {shortFormat.map((video, index) => (
              <a
                key={index}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-red-950/40 to-black/70 border border-red-500/20 rounded-3xl overflow-hidden hover:border-red-500/50 hover:-translate-y-1 transition duration-300"
              >
                <div className="aspect-[9/16] overflow-hidden bg-black flex items-center justify-center">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-contain bg-black group-hover:scale-105 transition duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-medium mb-2 group-hover:text-red-300 transition">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Click to watch the reel or short-form edit.
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.section>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 border-t border-red-500/20 pt-8 text-center text-gray-500 text-sm"
        >
          <p>© 2026 Ritch Malkam Ross • Video Editor Portfolio</p>
        </motion.footer>
      </div>
    </div>
  );
}