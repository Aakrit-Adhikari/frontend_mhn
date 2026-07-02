
import Hero from "@/components/tours/annapurna-base-camp/Hero";
import StatsSection from "@/components/tours/annapurna-base-camp/StateSection";
import Experience from "@/components/tours/annapurna-base-camp/Experience";
import Itinerary from "@/components/tours/annapurna-base-camp/Itinerary";
import RescueMissionSection from "@/components/tours/annapurna-base-camp/RescueMissionSection";
import Peaks from "@/components/tours/annapurna-base-camp/Peaks"
import PriceSection from "@/components/tours/annapurna-base-camp/PriceSection"
import Frame from "@/components/tours/annapurna-base-camp/Frame"
import Gallary from "@/components/tours/annapurna-base-camp/Gallary"
import Testimonial from "@/components/tours/annapurna-base-camp/Testimonial"
import Faq from "@/components/tours/annapurna-base-camp/Faq"
import Cta from "@/components/tours/annapurna-base-camp/Cta"

export default function Page() {
  return (
    <>
      <Hero/>
      <StatsSection/>
      <Experience/>
      <Itinerary/>
      <RescueMissionSection/>
      <Peaks/>
      <PriceSection/>
      <Frame/>
      <Gallary/>
      <Testimonial/>
      <Faq/>
      <Cta/>
      
    </>
  );
}