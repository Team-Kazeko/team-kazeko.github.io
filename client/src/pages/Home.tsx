import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { CarPhaseCard } from "@/components/CarPhaseCard";
import { CarViewer3D } from "@/components/CarViewer3D";
import { TrackRaceTime } from "@/components/TrackRaceTime";
import { ChevronDown, Mail, Instagram, Send, Wind, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(1, "Message is required"),
});
type ContactForm = z.infer<typeof contactSchema>;

const TEAM_MEMBERS = [
  { id: 1, name: "Rishwanth R.", role: "Team Manager", bio: "Leads the team vision and project management.", imageUrl: "/images/rishwanth.jpg", order: 1 },
  { id: 2, name: "Sangeeth L.", role: "CAD Lead", bio: "Responsible for 3D modeling and aerodynamic design.", imageUrl: "/images/sangeeth.jpg", order: 2 },
  { id: 3, name: "Harit K.", role: "Manufacturing Lead", bio: "Oversees the fabrication and assembly of the car.", imageUrl: "/images/harit.jpg", order: 3 },
  { id: 4, name: "Vamsi K.", role: "Public Relations", bio: "Manages team communications and sponsor relations.", imageUrl: "/images/vamsi.jpg", order: 4 },
];

import img1 from "@assets/20260603_095602_1780749796127.jpg";
import img2 from "@assets/20260603_095744_1780749796128.jpg";
import img3 from "@assets/20260603_095921_1780749796128.jpg";
import img4 from "@assets/20260603_095933_1780749796129.jpg";
import img5 from "@assets/20260603_100029_1780749796129.jpg";
import img6 from "@assets/20260604_121050_1780749796129.jpg";
import img7 from "@assets/20260604_121155_1780749796130.jpg";
import img8 from "@assets/20260604_121319_1780749796130.jpg";
import img9 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.20_PM_(1)_1780750143829.jpeg";
import img10 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.20_PM_1780750143829.jpeg";
import img11 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.21_PM_(1)_1780750143830.jpeg";
import img12 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.21_PM_1780750143831.jpeg";
import img13 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.22_PM_(1)_1780750143831.jpeg";
import img14 from "@assets/WhatsApp_Image_2026-06-06_at_4.45.22_PM_1780750143832.jpeg";
import img15 from "@assets/20260529_113957_1780827881816.jpg";
import img16 from "@assets/20260529_114139_1780827881816.jpg";
import img17 from "@assets/20260529_120146_1780827881817.jpg";
import logoAFA from "@assets/1_1780754198649.png";
import logoAamro from "@assets/Aamro_logo_small_size_1780754198650.png";
import logoTurboflow from "@assets/Trans_(1)oioi_1780758132839.png";
import logoVNC from "@assets/VNC_bluee_no_bg_1780754198651.png";

export default function Home() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);
  
  const [activePhaseId, setActivePhaseId] = useState<string>("hayate-11");
  const [activeCarTab, setActiveCarTab] = useState<"3d" | "sketches" | "cfd">("3d");

  const carPhaseData = [
    {
      id: "hayate-11",
      phase: "Phase 1",
      title: "Hayate 11",
      description: "This first prototype was designed to establish the foundation of our aerodynamic concepts and overall vehicle layout. It featured a low-profile nose, simple single-element front and rear wings, and curved sidepods with a smooth, continuous profile.",
      stats: { dragCoefficient: "0.607", liftCoefficient: "0.281" },
      has3DModel: true,
      objUrl: "/models/hayate-11.obj",
      mtlUrl: "/models/hayate-11.mtl",
      sketches: [
        "/images/hayate-11/sketches/1.png",
        "/images/hayate-11/sketches/2.png",
        "/images/hayate-11/sketches/3.png",
        "/images/hayate-11/sketches/4.png",
      ],
      cfd: [
        "/images/hayate-11/cfd/1.png",
        "/images/hayate-11/cfd/2.png",
        "/images/hayate-11/cfd/3.png",
        "/images/hayate-11/cfd/4.png",
        "/images/hayate-11/cfd/5.png",
      ],
    },
    {
      id: "hayate-12",
      phase: "Phase 2",
      title: "Hayate 12",
      description: "This second prototype built upon the foundations of the initial design with a more refined aerodynamic package. It features a tapered nose cone, a sloped front wing, curved sidepods with a flat upper surface, and a circular rear wing. The front wing was developed to guide airflow above the front wheels.",
      stats: { dragCoefficient: "0.542", liftCoefficient: "0.186" },
      has3DModel: true,
      objUrl: "/models/hayate-12.obj",
      mtlUrl: "/models/hayate-12.mtl",
      sketches: [
        "/images/hayate-12/sketches/2.png",
        "/images/hayate-12/sketches/3.png",
        "/images/hayate-12/sketches/4.png",
      ],
      cfd: [
        "/images/hayate-12/cfd/1.png",
        "/images/hayate-12/cfd/2.png",
        "/images/hayate-12/cfd/3.png",
        "/images/hayate-12/cfd/4.png",
        "/images/hayate-12/cfd/5.png",
      ],
    },
    {
      id: "hayate-13",
      phase: "Final Phase",
      title: "Hayate 14",
      description: "The Hayate 14 is the peak of our aerodynamic progress, featuring a tapered nose cone, three-element front wing, curved sidepods, and a rear wing with vortex plates. The front wing was crafted to direct air over the front wheels, cutting down on wheel-created turbulence. Curved sidepods keep the airflow smooth around the car's body and far from the rear wheels. Out back, the wing with its special vortex plates gives better airflow management and a neater aerodynamic setup.",
      stats: { dragCoefficient: "0.505", liftCoefficient: "0.058" },
      has3DModel: true,
      objUrl: "/models/hayate-13.obj",
      mtlUrl: "/models/hayate-13.mtl",
      sketches: [
        "/images/hayate-13/sketches/1.png",
        "/images/hayate-13/sketches/2.png",
        "/images/hayate-13/sketches/3.png",
        "/images/hayate-13/sketches/4.png",
        "/images/hayate-13/sketches/5.png",
      ],
      cfd: [
        "/images/hayate-13/cfd/1.png",
        "/images/hayate-13/cfd/2.png",
        "/images/hayate-13/cfd/3.png",
        "/images/hayate-13/cfd/4.png",
      ],
    },
  ];

  const currentCarPhase = carPhaseData.find((p) => p.id === activePhaseId) ?? carPhaseData[0];
  const carTabImages = activeCarTab === "sketches" ? currentCarPhase.sketches : currentCarPhase.cfd;

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (_data: ContactForm) => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
    toast({
      title: "Message Sent!",
      description: "Thanks! We'll get back to you at team.kazeko@gmail.com.",
      className: "bg-[#01796f] border-none text-white",
    });
    form.reset();
  };

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden selection:bg-[#17dfd4] selection:text-black">
      <Navbar />

      {/* === HERO SECTION === */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            src="/videos/hero.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black z-0" />
        </div>

        <div className="container relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-5 py-2 mb-6 rounded-full border border-[#17dfd4]/40 bg-white/5 text-[#17dfd4] font-tech text-sm uppercase tracking-[0.3em] backdrop-blur-xl shadow-[0_4px_24px_rgba(23,223,212,0.15),inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(23,223,212,0.08)]">
              STEM Racing Team
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500">
              <span className="text-white drop-shadow-[0_0_15px_rgba(23,223,212,0.5)]">KAZEKO</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-tech max-w-2xl mx-auto mb-10 leading-relaxed">
              Driven by <span className="text-[#17dfd4] font-bold">Wind</span>. Built to <span className="text-white font-bold">Win</span>.
            </p>
            
            <ScrollLink
              to="about"
              smooth={true}
              duration={800}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#17dfd4] text-black font-tech font-bold uppercase tracking-widest text-sm rounded hover:bg-white transition-all cursor-pointer shadow-[0_0_20px_rgba(23,223,212,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              View Our Journey
              <ChevronDown className="group-hover:translate-y-1 transition-transform" />
            </ScrollLink>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs font-tech uppercase tracking-widest"
        >
          Scroll Down
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#17dfd4] to-transparent" />
        </motion.div>
      </section>

      {/* === ABOUT SECTION === */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeader title="The Wind Child" subtitle="Our Philosophy" align="left" />
              <p className="text-lg text-gray-300 leading-loose mb-6">
                "Kazeko" translates to <span className="text-[#17dfd4]">Wind Child</span> in Japanese. This name embodies our engineering philosophy: harnessing the invisible power of air to achieve maximum velocity.
              </p>
              <p className="text-gray-400 leading-loose">
                We are a team of passionate high school students competing in STEM Racing, the world's largest STEM competition. We don't just build miniature cars; we engineer aerodynamic masterpieces, manage a brand, and push the boundaries of what student teams can achieve.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-4 border border-white/10 rounded bg-white/5">
                  <h4 className="text-3xl font-heading font-bold text-[#17dfd4] mb-1">1.476s</h4>
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-tech">Target Race Time</p>
                </div>
                <div className="p-4 border border-white/10 rounded bg-white/5">
                  <h4 className="text-3xl font-heading font-bold text-[#17dfd4] mb-1">20m</h4>
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-tech">Track Length</p>
                </div>
              </div>
            </motion.div>

              <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square rounded-2xl overflow-hidden border border-[#01796f]/30"
            >
              <img 
                src="/images/philosophy.png" 
                alt="Aerodynamics Visualization" 
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* === TEAM SECTION === */}
      <section id="team" className="py-24 bg-[#050505]">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader title="Meet The Crew" subtitle="Behind the Wheel" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <TeamMemberCard key={member.id} member={member} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* === CAR DEVELOPMENT SECTION === */}
      <section id="car" className="pt-24 pb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#01796f]/5 skew-x-12 transform translate-x-1/4" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader title="Engineering Evolution" subtitle="The Hayate Series" />

          <div className="flex flex-col gap-6 mt-10">
            {/* Top: Phase Selector Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {carPhaseData.map((phase, idx) => (
                <CarPhaseCard
                  key={phase.id}
                  phase={phase}
                  isActive={activePhaseId === phase.id}
                  index={idx}
                  onClick={() => {
                    setActivePhaseId(phase.id);
                    setActiveCarTab(phase.has3DModel ? "3d" : "sketches");
                  }}
                />
              ))}
            </div>

            {/* Below: Content Panel */}
            <div className="flex-1 flex flex-col">
              {/* Tab bar */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {(["3d", "sketches", "cfd"] as const).map((tab) => {
                  const labels = { "3d": "3D Model", sketches: "Sketches", cfd: "CFD Visualization" };
                  const disabled = tab === "3d" && !currentCarPhase.has3DModel;
                  return (
                    <button
                      key={tab}
                      onClick={() => { if (!disabled) setActiveCarTab(tab); }}
                      disabled={disabled}
                      className={`px-4 py-2 rounded-lg font-tech font-bold text-xs uppercase tracking-widest border transition-all duration-200 ${
                        activeCarTab === tab
                          ? "bg-[#17dfd4] text-black border-[#17dfd4] shadow-[0_0_12px_rgba(23,223,212,0.4)]"
                          : disabled
                          ? "border-white/5 text-gray-700 cursor-not-allowed"
                          : "border-white/10 text-gray-400 hover:border-[#17dfd4]/40 hover:text-[#17dfd4]"
                      }`}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
                <span className="ml-auto text-gray-700 font-tech text-[10px] uppercase tracking-widest hidden sm:block">
                  {currentCarPhase.phase} — {currentCarPhase.title}
                </span>
              </div>

              {/* Content Area */}
              <div className="rounded-2xl overflow-hidden" style={{ minHeight: 480 }}>
                {activeCarTab === "3d" && currentCarPhase.has3DModel ? (
                  <CarViewer3D
                    key={currentCarPhase.id}
                    objUrl={currentCarPhase.objUrl}
                    mtlUrl={currentCarPhase.mtlUrl}
                  />
                ) : activeCarTab !== "3d" && carTabImages.length > 0 ? (
                  <div className="w-full bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 overflow-y-auto" style={{ maxHeight: 560 }}>
                    <div className={`grid gap-4 ${carTabImages.length <= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
                      {carTabImages.map((src, i) => (
                        <div key={i} className="aspect-video bg-black rounded-xl overflow-hidden border border-white/5 group cursor-zoom-in relative">
                          <img
                            src={src}
                            alt={`${activeCarTab} ${i + 1}`}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute bottom-2 right-3 text-white/30 font-tech text-[10px]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="w-full bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col items-center justify-center gap-4" style={{ minHeight: 480 }}>
                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                      <Wind className="w-7 h-7 text-gray-700" />
                    </div>
                    <p className="text-gray-600 font-tech text-sm uppercase tracking-widest">
                      {!currentCarPhase.has3DModel && activeCarTab === "3d" ? "3D model coming soon" : "Images coming soon"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* === LIVERY SHOWCASE & REVEAL === */}
        <div className="container mx-auto px-4 md:px-8 mt-16">
          <div className="space-y-12">
            <div className="bg-[#0a0a0a] border border-[#01796f]/30 rounded-2xl p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(23,223,212,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-[shimmer_3s_infinite_linear]" />
              
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-heading font-bold text-white mb-4">
                    The <span className="text-[#17dfd4]">Hayate</span> Livery
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Our latest livery design emphasizes the flow of air over the chassis. The distinct Cyan streaks represent high-velocity airflow channels, while the matte black body minimizes visual weight and distraction.
                  </p>
                  <ul className="space-y-3 mb-8">
                     {["Minimalist Aesthetic", "High Contrast Visibility", "Sponsor Optimized Placement"].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 text-sm font-tech text-gray-300">
                         <CheckCircle className="w-4 h-4 text-[#17dfd4]" /> {item}
                       </li>
                     ))}
                  </ul>
                </div>
                
                <div className="relative">
                   <img 
                      src="/images/livery.png" 
                      alt="Car Livery Design" 
                      className="w-full rounded-lg shadow-2xl border border-white/10 group-hover:border-[#17dfd4]/50 transition-colors duration-500"
                   />
                </div>
              </div>
            </div>

            <TrackRaceTime />
          </div>
        </div>
      </section>

      {/* === GALLERY SECTION === */}
      <section id="gallery" className="pt-12 pb-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader title="Team Kazeko Visuals" subtitle="Gallery" />

          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {[
              { src: img1, alt: "Team discussion in classroom" },
              { src: img2, alt: "Team brainstorming session" },
              { src: img3, alt: "Team working on tablet" },
              { src: img4, alt: "Team planning session" },
              { src: img5, alt: "Team reviewing designs" },
              { src: img6, alt: "Team in uniform with tablets" },
              { src: img7, alt: "Team collaboration" },
              { src: img8, alt: "Team strategy session" },
              { src: img9, alt: "Sanding car component" },
              { src: img10, alt: "Applying gesso to car part" },
              { src: img11, alt: "Team Kazeko uniforms" },
              { src: img12, alt: "Airbrushing component" },
              { src: img13, alt: "Team working at computers" },
              { src: img14, alt: "Team celebrating" },
              { src: img15, alt: "Team members painting car component" },
              { src: img16, alt: "Team selfie during build session" },
              { src: img17, alt: "Team working on CAD design" },
            ].map((item, i) => (
              <div
                key={i}
                className="break-inside-avoid overflow-hidden rounded-lg relative group cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-[#17dfd4]/0 group-hover:bg-[#17dfd4]/10 transition-all duration-500 rounded-lg ring-0 group-hover:ring-2 group-hover:ring-[#17dfd4]/60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === MERCHANDISE SECTION === */}
      <section id="merch" className="py-24 relative overflow-hidden bg-[#050505]">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader title="Team Merchandise" subtitle="Wear the Spirit" />
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-black/50 border border-white/10 rounded-3xl overflow-hidden group hover:border-[#17dfd4]/30 transition-all"
            >
              <div className="grid md:grid-cols-2 items-center">
                <div className="aspect-square p-4 flex items-center justify-center bg-gradient-to-br from-black to-[#01796f]/20 overflow-hidden">
                  <img 
                    src="/images/jersey.png" 
                    alt="Team Jersey Design" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-8 md:p-12 space-y-6">
                  <h3 className="text-3xl font-heading font-black text-[#17dfd4] uppercase tracking-tighter">Team Jersey</h3>
                  <p className="text-gray-300 leading-loose font-light italic">
                    "The team uniform was designed to embody the principles of speed, precision and aerodynamic performance that are at the very core of our STEM Racing journey. The design for the STEM Racing uniform was inspired by the patterns of air flow and the sleek designs of race cars. The initial design of the uniform was conceptualized by members of the STEM Racing team. The final design was gifted to and manufactured by our sponsor, AFA Apparels."
                  </p>
                  <div className="h-px bg-white/10 w-full" />
                  <p className="text-xs font-tech uppercase tracking-[0.3em] text-gray-500">Official Team Apparel 2026</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === SPONSORS SECTION === */}
      <section id="sponsors" className="py-24 bg-white text-black">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-[#01796f] font-tech uppercase tracking-[0.2em] text-sm font-bold block mb-2">
              Fueled By
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-black uppercase">
              Our Partners
            </h2>
            <div className="h-1 bg-[#17dfd4] w-24 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { logo: "/images/simscale.png", name: "SimScale", role: "Simulation Partner", bg: "bg-white", logoSize: "h-14", url: "https://www.simscale.com/" },
              { logo: logoAFA, name: "Al Farhan Apparels", role: "Uniform Partner", bg: "bg-white", logoSize: "h-14", url: "https://tryafa.com/" },
              { logo: logoAamro, name: "Aamro", role: "Finance Partner", bg: "bg-white", logoSize: "h-14", url: "https://www.aamrofreight.com/" },
              { logo: logoVNC, name: "VNC", role: "Finance Partner", bg: "bg-white", logoSize: "h-14", url: "https://vncec.com/" },
              { logo: logoTurboflow, name: "Turboflow", role: "CFD Partner", bg: "bg-black", logoSize: "h-24", fillCard: true, url: "https://turboflow.cloud/" },
            ].map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-[0_0_25px_rgba(23,223,212,0.3)] transition-all duration-300 block"
              >
                <div className={`${sponsor.bg} ${(sponsor as any).fillCard ? "p-3" : "px-6 pt-7 pb-4"} flex items-center justify-center h-36`}>
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className={`${(sponsor as any).fillCard ? "w-full h-full object-cover" : `${sponsor.logoSize} w-full object-contain`} grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-105`}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/90 py-1 px-3 text-center flex items-center justify-between gap-2">
                  <span className="text-white font-tech text-[10px] uppercase tracking-wide truncate">{sponsor.name}</span>
                  <span className="text-[#17dfd4] font-tech text-[10px] uppercase tracking-wide whitespace-nowrap">{sponsor.role}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-24 bg-[#0a0a0a] relative">
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#17dfd4] opacity-5 rounded-full blur-[100px]" />
         
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mx-auto bg-black border border-[#01796f]/30 rounded-2xl p-8 md:p-12 shadow-2xl">
            <SectionHeader title="Get In Touch" subtitle="Contact Us" />
            
            <div className="grid md:grid-cols-2 gap-12">
               {/* Contact Info */}
               <div className="space-y-8">
                 <p className="text-gray-400 leading-relaxed">
                   Whether you're interested in sponsorship, have technical questions, or just want to say hi, we'd love to hear from you.
                 </p>
                 
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-4 text-white group">
                    <div className="p-3 bg-white/5 rounded group-hover:bg-[#17dfd4]/20 transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-tech uppercase tracking-widest">Email Us</span>
                      <a href="mailto:team.kazeko@gmail.com" className="font-tech text-lg hover:text-[#17dfd4] transition-colors">team.kazeko@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-white group">
                    <div className="p-3 bg-white/5 rounded group-hover:bg-gradient-to-tr group-hover:from-[#f9ce34] group-hover:via-[#ee2a7b] group-hover:to-[#6228d7] transition-all duration-300">
                      <Instagram className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-tech uppercase tracking-widest">Follow Us</span>
                      <a href="https://www.instagram.com/team.kazeko?igsh=MXhwNWdjZXdyZGV6Mg==" target="_blank" rel="noopener noreferrer" className="font-tech text-lg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#f9ce34] group-hover:via-[#ee2a7b] group-hover:to-[#6228d7] transition-all duration-300">@team.kazeko</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-white group">
                    <div className="p-3 bg-white/5 rounded group-hover:bg-[#FF0000] transition-colors">
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-tech uppercase tracking-widest">YouTube</span>
                      <a href="https://youtube.com/@teamkazeko-stemracing?si=_4uZiyTCegVZxMy9" target="_blank" rel="noopener noreferrer" className="font-tech text-lg group-hover:text-[#FF0000] transition-colors">Team Kazeko - STEM Racing</a>
                    </div>
                  </div>
                </div>
               </div>

               {/* Form */}
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 <div className="space-y-2">
                   <label htmlFor="name" className="text-xs uppercase font-tech text-gray-500 tracking-wider font-bold">Name</label>
                   <input
                     {...form.register("name")}
                     className="w-full bg-[#111] border border-white/10 rounded p-3 text-white focus:outline-none focus:border-[#17dfd4] focus:ring-1 focus:ring-[#17dfd4] transition-all"
                     placeholder="Your Name"
                   />
                   {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                 </div>

                 <div className="space-y-2">
                   <label htmlFor="email" className="text-xs uppercase font-tech text-gray-500 tracking-wider font-bold">Email</label>
                   <input
                     {...form.register("email")}
                     className="w-full bg-[#111] border border-white/10 rounded p-3 text-white focus:outline-none focus:border-[#17dfd4] focus:ring-1 focus:ring-[#17dfd4] transition-all"
                     placeholder="your@email.com"
                   />
                    {form.formState.errors.email && <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>}
                 </div>

                 <div className="space-y-2">
                   <label htmlFor="message" className="text-xs uppercase font-tech text-gray-500 tracking-wider font-bold">Message</label>
                   <textarea
                     {...form.register("message")}
                     rows={4}
                     className="w-full bg-[#111] border border-white/10 rounded p-3 text-white focus:outline-none focus:border-[#17dfd4] focus:ring-1 focus:ring-[#17dfd4] transition-all resize-none"
                     placeholder="How can we help?"
                   />
                   {form.formState.errors.message && <p className="text-red-500 text-xs">{form.formState.errors.message.message}</p>}
                 </div>

                 <button
                   type="submit"
                   disabled={sending}
                   className="w-full bg-[#17dfd4] text-black font-tech font-bold uppercase py-4 rounded hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                 >
                   {sending ? (
                     <>Sending...</>
                   ) : (
                     <>Send Message <Send size={18} /></>
                   )}
                 </button>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="bg-black py-12 border-t border-white/10 text-center">
        <div className="container mx-auto px-4">
           <div className="flex justify-center mb-6">
             <div>
               <img src="/images/logo.png" className="w-16 h-16 object-contain" alt="Logo" />
             </div>
           </div>
           <p className="text-gray-500 text-sm font-tech uppercase tracking-widest mb-4">
             Team Kazeko &copy; {new Date().getFullYear()}
           </p>
           <p className="text-gray-700 text-xs max-w-md mx-auto">
             Driven by Wind. Built to Win. A student STEM Racing Team based in UAE
           </p>
        </div>
      </footer>
    </div>
  );
}
