import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { KopitiamCinemaHero } from "@/components/KopitiamCinemaHero";
import { StorySection } from "@/components/StorySection";
import { ActionRailSection } from "@/components/ActionRailSection";
import { FullMenuSection } from "@/components/FullMenuSection";
import { OutletsSection } from "@/components/OutletsSection";
import { OrderAndCateringSection } from "@/components/OrderAndCateringSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#111110]">
      <CustomCursor />
      <ScrollProgressBar />
      <KopitiamCinemaHero />
      <StorySection />
      <ActionRailSection />
      <FullMenuSection />
      <OutletsSection />
      <OrderAndCateringSection />
      <Footer />
    </main>
  );
}
