import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCarousel from '@/components/sections/features/FeaturesMediaCarousel';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import FooterBasic from '@/components/sections/footer/FooterBasic';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <div id="hero" data-section="hero" data-webild-component="HeroBillboardBrand" data-webild-component-path="@/components/sections/hero/HeroBillboardBrand">
        <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
            brand="LUXURY POOLS"
            description="Build the Backyard You've Always Imagined. Custom-designed luxury pools, outdoor living spaces, and breathtaking backyard environments built with precision, craftsmanship, and timeless design."
            primaryButton={{ text: "Schedule a Free Consultation", href: "#contact" }}
            secondaryButton={{ text: "View Our Projects", href: "#projects" }}
            videoSrc="http://img.b2bpic.net/free-photo/no-people-just-nature-beauty-reflected-water-generated-by-ai_188544-9838.jpg"
            imageSrc="http://img.b2bpic.net/free-photo/woman-sitting-by-poolside-wiht-mountain-view_53876-14438.jpg"
            textAnimation="fade-blur"
          />
        </SectionErrorBoundary>
      </div>

      <div id="metrics" data-section="metrics" data-webild-component="MetricsFeatureCards" data-webild-component-path="@/components/sections/metrics/MetricsFeatureCards">
        <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
            tag="Excellence"
            title="Defining Luxury Construction"
            description="With over two decades of architectural precision and high-end execution."
            metrics={[
              { value: "500+", title: "Luxury Pools", features: ["Custom Design", "Architectural Grade", "Precision Build"] },
              { value: "20+", title: "Years Experience", features: ["Expert Craftsmanship", "Timeless Legacy", "Innovation"] },
              { value: "98%", title: "Customer Satisfaction", features: ["Dedicated Support", "Project Clarity", "Luxury Service"] },
              { value: "$50M+", title: "Projects Completed", features: ["Grand Scale", "Estate Quality", "Premium Value"] }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>

      <div id="design" data-section="design" data-webild-component="FeaturesMediaCarousel" data-webild-component-path="@/components/sections/features/FeaturesMediaCarousel">
        <SectionErrorBoundary name="design">
          <FeaturesMediaCarousel
            tag="Architecture"
            title="Custom Pool Design"
            description="Each project begins with a 3D visualization tailored to the natural architecture of your estate."
            items={[
              { title: "Infinity Pools", description: "Seamless water horizons.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-outdoor-swimming-pool-with-stair_74190-6838.jpg" },
              { title: "Geometric Pools", description: "Structured elegance and symmetry.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/umbrella-chair-with-pool_74190-4135.jpg" },
              { title: "Luxury Spas", description: "Integrated wellness sanctuaries.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/friends-having-nice-barbeque-together_23-2149271918.jpg" },
              { title: "Lap Pools", description: "Fitness meets sophistication.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/stair-pool_1203-2592.jpg" },
              { title: "Freeform Pools", description: "Organic shapes crafted for nature.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/luxurious-modern-villa-with-swimming-pool_23-2152008224.jpg" },
              { title: "Permit Planning", description: "Full regulatory management.", buttonIcon: "ArrowRight", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-santorini-garden_23-2151977280.jpg" }
            ]}
            textAnimation="fade"
          />
        </SectionErrorBoundary>
      </div>

      <div id="construction" data-section="construction" data-webild-component="FeaturesImageBento" data-webild-component-path="@/components/sections/features/FeaturesImageBento">
        <SectionErrorBoundary name="construction">
          <FeaturesImageBento
            tag="Craftsmanship"
            title="Masterful Construction"
            description="From structural engineering to the final tile, precision is our standard."
            items={[
              { title: "Excavation", description: "Precise foundation work.", imageSrc: "http://img.b2bpic.net/free-photo/blue-swimming-pool-rippled-water_1232-3419.jpg" },
              { title: "Engineering", description: "Structural integrity matters.", imageSrc: "http://img.b2bpic.net/free-photo/empty-swimming-pool-with-hydrotherapy-showers-health-spa-copy-space_637285-6699.jpg" },
              { title: "Concrete", description: "Shell construction mastery.", imageSrc: "http://img.b2bpic.net/free-photo/top-view-outdoor-swimming-pool-resort-hotel-leisure-relax_74190-14107.jpg" },
              { title: "Plumbing", description: "Hydraulic excellence.", imageSrc: "http://img.b2bpic.net/free-photo/square-black-white-seen-from-side_1203-676.jpg" },
              { title: "Electrical", description: "Smart home automation.", imageSrc: "http://img.b2bpic.net/free-photo/stairpool_74190-1382.jpg" },
              { title: "Tiling", description: "Artisan stone finishes.", imageSrc: "http://img.b2bpic.net/free-photo/top-view-swimming-pool-with-deck-chairs_1203-1516.jpg" },
              { title: "Finishing", description: "The perfect touch.", imageSrc: "http://img.b2bpic.net/free-photo/modern-architectural-building_181624-527.jpg" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>

      <div id="living" data-section="living" data-webild-component="FeaturesMediaCarousel" data-webild-component-path="@/components/sections/features/FeaturesMediaCarousel">
        <SectionErrorBoundary name="living">
          <FeaturesMediaCarousel
            tag="Lifestyle"
            title="Outdoor Living"
            description="Extend your home's luxury into the backyard with bespoke entertainment spaces."
            items={[
              { title: "Kitchens", description: "Fully equipped outdoor chef stations.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/cute-woman-sunglasses-sunbathing-looking-relaxed_259150-59183.jpg" },
              { title: "Fire Features", description: "Bespoke fire pits and bowls.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/lamp-against-red-brick-wall-night_1339-3096.jpg" },
              { title: "Pergolas", description: "Architectural shade structures.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263533.jpg" },
              { title: "Bars", description: "Premium outdoor lounge bars.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/modern-chair-table_74190-1649.jpg" },
              { title: "Lighting", description: "Intelligent nightscapes.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/table-dinner_74190-1261.jpg" },
              { title: "Stone Decking", description: "Natural luxury surfaces.", buttonIcon: "Sparkles", imageSrc: "http://img.b2bpic.net/free-photo/rustic-patio-with-deck-furniture-vegetation_23-2150698328.jpg" }
            ]}
            textAnimation="fade-blur"
          />
        </SectionErrorBoundary>
      </div>

      <div id="projects" data-section="projects" data-webild-component="FeaturesImageBento" data-webild-component-path="@/components/sections/features/FeaturesImageBento">
        <SectionErrorBoundary name="projects">
          <FeaturesImageBento
            tag="Portfolio"
            title="Project Gallery"
            description="Real projects, real craftsmanship, real beauty."
            items={[
              { title: "Estate One", description: "Infinity edge views.", imageSrc: "http://img.b2bpic.net/free-photo/hotel-pool-resort_74190-1621.jpg" },
              { title: "Estate Two", description: "Night lighting excellence.", imageSrc: "http://img.b2bpic.net/free-photo/beach-chair-resort_1150-17976.jpg" },
              { title: "Estate Three", description: "Outdoor kitchen hub.", imageSrc: "http://img.b2bpic.net/free-photo/rear-view-woman-swimming-relaxing-pool-with-wide-open-arms-crystal-clear-water_1253-1032.jpg" },
              { title: "Estate Four", description: "Modern geometric perfection.", imageSrc: "http://img.b2bpic.net/free-photo/photo-optimistic-dark-skinned-man-laughs-best-friend-who-prepares-first-swimming_273609-27262.jpg" },
              { title: "Estate Five", description: "Waterfall tranquility.", imageSrc: "http://img.b2bpic.net/free-photo/swimming-pool-summer-time_53876-18016.jpg" },
              { title: "Estate Six", description: "Resort style patio.", imageSrc: "http://img.b2bpic.net/free-photo/swimming-pool-summer-time_53876-33841.jpg" },
              { title: "Estate Seven", description: "Bespoke fire features.", imageSrc: "http://img.b2bpic.net/free-photo/rustic-patio-furniture-house-deck-with-vegetation_23-2150698290.jpg" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>

      <div id="testimonials" data-section="testimonials" data-webild-component="TestimonialMarqueeOverlayCards" data-webild-component-path="@/components/sections/testimonial/TestimonialMarqueeOverlayCards">
        <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
            tag="Testimonials"
            title="Client Experience"
            description="We are honored to build environments for discerning clients."
            testimonials={[
              { name: "Sarah Miller", role: "CEO", company: "Tech Innovations", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/front-view-beautiful-smiling-woman_23-2148588748.jpg" },
              { name: "John Davis", role: "Architect", company: "Studio X", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/model-wearing-beautiful-shade-clothing_23-2151428001.jpg" },
              { name: "Elena Ross", role: "Design Director", company: "Modern Life", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-relaxing-around-swimming-pool-resort-hotel-vacation_74190-16347.jpg" },
              { name: "David Wu", role: "Founder", company: "Growth Partners", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-garden_23-2147986358.jpg" },
              { name: "Monica Lee", role: "Manager", company: "Vogue Properties", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/happy-builder-hardhat_1398-1730.jpg" }
            ]}
            textAnimation="fade-blur"
          />
        </SectionErrorBoundary>
      </div>

      <div id="faq" data-section="faq" data-webild-component="FaqTwoColumn" data-webild-component-path="@/components/sections/faq/FaqTwoColumn">
        <SectionErrorBoundary name="faq">
          <FaqTwoColumn
            tag="Inquiry"
            title="Common Questions"
            description="Everything you need to know about starting your project."
            items={[
              { question: "How long is construction?", answer: "Average projects take 12-16 weeks." },
              { question: "Do you offer custom designs?", answer: "Yes, every pool is bespoke." },
              { question: "Can you remodel pools?", answer: "We specialize in modern transformations." },
              { question: "Do you handle permits?", answer: "We manage the entire regulatory process." },
              { question: "Do you build outdoor kitchens?", answer: "We create full luxury living spaces." },
              { question: "What warranties are included?", answer: "Industry-leading multi-year coverage." }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>

      <div id="contact" data-section="contact" data-webild-component="ContactCta" data-webild-component-path="@/components/sections/contact/ContactCta">
        <SectionErrorBoundary name="contact">
          <ContactCta
            tag="Consultation"
            text="Transform Your Backyard Into a Private Resort. Request your free design consultation today."
            primaryButton={{ text: "Schedule Free Consultation", href: "#" }}
            secondaryButton={{ text: "View Portfolio", href: "#projects" }}
            textAnimation="fade"
          />
        </SectionErrorBoundary>
      </div>

      <div id="footer" data-section="footer" data-webild-component="FooterBasic" data-webild-component-path="@/components/sections/footer/FooterBasic">
        <SectionErrorBoundary name="footer">
          <FooterBasic
            columns={[
              { title: "Company", items: [{ label: "About", href: "#" }, { label: "Projects", href: "#" }, { label: "Contact", href: "#" }] },
              { title: "Services", items: [{ label: "Design", href: "#" }, { label: "Construction", href: "#" }, { label: "Outdoor", href: "#" }] },
              { title: "Legal", items: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }] }
            ]}
            leftText="© 2024 LUXURY POOLS. All rights reserved."
            rightText="Crafted with precision."
          />
        </SectionErrorBoundary>
      </div>
    </>
  );
}