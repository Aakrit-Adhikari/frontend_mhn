
import Hero from "@/components/tours/langtang-valley/Hero";
import StateSection from "@/components/tours/langtang-valley/StateSection";
import ExperienceSection from "@/components/tours/langtang-valley/Experience";
import Itinerary from "@/components/tours/langtang-valley/Itinerary";
import RescueMissionSection from "@/components/tours/langtang-valley/RescueMissionSection";
import Peaks from "@/components/tours/langtang-valley/Peaks";
import PriceSection from "@/components/tours/langtang-valley/PriceSection";
import Frame from "@/components/tours/langtang-valley/Frame";
import Gallary from "@/components/tours/langtang-valley/Gallary";
import Testimonial from "@/components/tours/langtang-valley/Testimonial";
import Faq from "@/components/tours/langtang-valley/Faq";
import Cta from "@/components/tours/langtang-valley/Cta";

export default function Page() {
  return (
    <>
      <Hero/>
      <StateSection/>
      <ExperienceSection/>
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