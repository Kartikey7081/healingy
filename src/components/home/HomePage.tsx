import HeroSection from "./HeroSection";
import FirstStepSection from "./FirstStepSection";
import AboutSection from "./AboutSection";
import WhyChooseUs from "./WhyChooseUs";
import ServicesSection from "./ServicesSection";
import HowWeWork from "./HowWeWork";
import TestimonialsSection from "./TestimonialsSection";
import BlogSection from "./BlogSection";
import ConsultationSection from "./ConsultationSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <FirstStepSection />

      <AboutSection />

      <WhyChooseUs />

    <ServicesSection />

  <HowWeWork />

            <TestimonialsSection />

     {/* <BlogSection /> */}

       <ConsultationSection /> 
    </main>
  );
}