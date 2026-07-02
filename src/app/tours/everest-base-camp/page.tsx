import Hero from "@/components/tours/everest-base-camp/Hero";
import OverviewSection from "@/components/tours/everest-base-camp/OverviewSection";
import PeaksSection from "@/components/tours/everest-base-camp/PeaksSection";
import Experience from "@/components/tours/everest-base-camp/Experience";
import Itinerary from "@/components/tours/everest-base-camp/Itinerary";
import RescueMissionSection from "@/components/tours/everest-base-camp/RescueMissionSection";
import PriceSection from "@/components/tours/everest-base-camp/PriceSection";
import Frame from "@/components/tours/everest-base-camp/Frame";
import BestTime from "@/components/tours/everest-base-camp/BestTime";
import BeforeBook from "@/components/tours/everest-base-camp/BeforeBook";
import Permits from "@/components/tours/everest-base-camp/Permits";
import HelicopterVsTrek from "@/components/tours/everest-base-camp/HelicopterVsTrek";
import Gallary from "@/components/tours/everest-base-camp/Gallary";
import Testimonial from "@/components/tours/everest-base-camp/Testimonial";
import Faq from "@/components/tours/everest-base-camp/Faq";
import Cta from "@/components/tours/everest-base-camp/Cta";

export default function Page() {
  return (
    <>
      <Hero/>
      <OverviewSection/>
      <PeaksSection/>
      <Experience/>
      <Itinerary />
      <RescueMissionSection/>
      <PriceSection/>
      <Frame/>
      <Gallary/>
      <BestTime/>
      <BeforeBook/>
      <Permits/>
      <HelicopterVsTrek/>
      <Testimonial/>
      <Faq/>
      <Cta/>
    </>
  );
}