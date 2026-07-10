import React from 'react';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';
import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ConstructionProcessSection(): React.JSX.Element {
  const steps = [
    {
      number: "01",
      title: "Free Consultation",
      description: "We begin with an on-site evaluation to understand your vision, assess the property, and discuss your lifestyle needs."
    },
    {
      number: "02",
      title: "Custom Design",
      description: "Our architectural designers create a bespoke concept tailored specifically to your home's aesthetic and topography."
    },
    {
      number: "03",
      title: "3D Visualization",
      description: "Experience your future backyard through immersive 3D renderings, allowing for precise adjustments before breaking ground."
    },
    {
      number: "04",
      title: "Engineering & Permits",
      description: "We handle all structural engineering and municipal permitting to ensure your project meets the highest safety standards."
    },
    {
      number: "05",
      title: "Construction",
      description: "Our master craftsmen execute the build with precision, from excavation and steel reinforcement to premium tile installation."
    },
    {
      number: "06",
      title: "Final Walkthrough",
      description: "We commission all systems, balance the water chemistry, and guide you through the operation of your new luxury pool."
    }
  ];

  return (
    <div id="construction-process" data-webild-section="construction-process" className="py-24 bg-background">
      <SectionErrorBoundary name="construction-process">
        <div className="w-content-width mx-auto">
          <div className="max-w-3xl mb-16">
            <TextAnimation 
              text="The Process" 
              variant="slide-up" 
              gradientText={false} 
              tag="span" 
              className="text-sm font-sans tracking-widest uppercase text-accent mb-4 block" 
            />
            <TextAnimation 
              text="Journey to Your Private Resort" 
              variant="slide-up" 
              gradientText={false} 
              tag="h2" 
              className="text-4xl md:text-5xl font-tight text-foreground mb-6" 
            />
            <TextAnimation 
              text="A seamless, transparent, and meticulously managed construction experience from initial concept to final completion." 
              variant="fade" 
              gradientText={false} 
              tag="p" 
              className="text-lg text-accent" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <ScrollReveal key={index} variant="slide-up" delay={index * 0.1}>
                <div className="card p-8 h-full border border-border/10 hover:border-foreground/20 transition-colors duration-300">
                  <div className="text-4xl font-tight text-background-accent mb-6 opacity-50">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-tight text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-accent leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionErrorBoundary>
    </div>
  );
}