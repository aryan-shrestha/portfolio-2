import { HeroStatement } from "@/components/hero/HeroStatement";
import { FeaturedProjectList } from "@/components/sections/FeaturedProjectList";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StackSection } from "@/components/sections/StackSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-y-12 md:gap-y-24">
      <HeroStatement />
      <FeaturedProjectList />
      {/* <ServicesSection /> */}
      <StackSection />
    </div>
  );
}
