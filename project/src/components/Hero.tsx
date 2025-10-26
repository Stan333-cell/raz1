import AnimatedSection from './AnimatedSection';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
<video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black z-10" />

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <AnimatedSection animation="fade-up" delay={0}>
          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-4 sm:mb-6 font-semibold">Detailing Premium Auto</p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={200}>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 lg:mb-10 leading-tight px-2">
            Strălucire de Showroom
            <span className="block text-[#C9A961] mt-2 sm:mt-4 text-glow">În Brașov</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={400}>
          <p className="text-base sm:text-xl lg:text-2xl text-[#d1d1d1] mb-10 sm:mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed px-2">
            Răzvan Detailing transformă fiecare mașină într-o operă de artă în Brașov.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={600}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://wa.me/40784511361"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C9A961] text-black px-12 py-5 rounded-sm text-lg font-bold hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong w-full sm:w-auto text-center relative overflow-hidden group shimmer"
            >
              <span className="relative z-10">Contactează-ne</span>
            </a>
            <button
              onClick={() => scrollToSection('services')}
              className="border-2 border-[#C9A961] text-[#C9A961] px-12 py-5 rounded-sm text-lg font-bold hover:bg-[#C9A961] hover:text-black transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 w-full sm:w-auto relative overflow-hidden group hover:glow-gold"
            >
              <span className="relative z-10">Proiectele Noastre</span>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A961] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
