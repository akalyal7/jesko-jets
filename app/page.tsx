import HeroScroll from "./components/HeroScroll";
import PlaneMorph from "./components/PlaneMorph";
import SectionIntro from "./components/SectionIntro";
import InteriorExperience from "./components/InteriorExperience";
import FleetShowcase from "./components/FleetShowcase";
import Globe from "./components/Globe";
import BookingCTA from "./components/BookingCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative">
      {/* SECTION 1: Hero Cloud Sequence */}
      <HeroScroll />

      {/* SECTION 2: Typography Intro */}
      <SectionIntro 
        subtitle="The Standard of Excellence"
        title="Engineering Silence. Mastering Speed."
        description="Our fleet represents the pinnacle of aerospace engineering, where every detail is meticulously crafted to provide a sanctuary in the skies."
      />

      {/* SECTION 3: Plane Morph Sequence */}
      <PlaneMorph />

      {/* SECTION 4: Fleet Showcase */}
      <FleetShowcase />

      {/* SECTION 5: Interior Experience Sequence */}
      <InteriorExperience />

      {/* SECTION 6: Globe Video Finale */}
      <Globe />

      {/* SECTION 7: Call to Action */}
      <BookingCTA />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
