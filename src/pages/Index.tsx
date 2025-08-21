import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProblemsSection } from "@/components/ProblemsSection";
import { MethodologySection } from "@/components/MethodologySection";
import { StatesSection } from "@/components/StatesSection";
import { QualificationsSection } from "@/components/QualificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <ExpertiseSection />
      <ProblemsSection />
      <MethodologySection />
      <StatesSection />
      <QualificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
