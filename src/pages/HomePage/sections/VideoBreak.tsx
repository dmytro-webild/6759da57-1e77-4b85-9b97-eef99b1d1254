import ScrollReveal from '@/components/ui/ScrollReveal';

export default function VideoBreakSection() {
  return (
    <section data-webild-section="video-break" id="video-break" className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          src="https://assets.mixkit.co/videos/preview/mixkit-water-ripples-on-a-pool-surface-20728-large.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      <div className="relative z-10 w-content-width mx-auto text-center">
        <ScrollReveal variant="fade">
          <h2 className="text-4xl md:text-6xl font-tight text-white mb-6">
            The Element of Tranquility
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-sans">
            Experience the soothing presence of flowing water, seamlessly integrated into your luxury outdoor living space.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}