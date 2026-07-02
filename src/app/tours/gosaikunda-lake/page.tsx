import React from 'react'
import Hero from '@/components/tours/gosaikunda-lake/Hero'
import StatsSection from '@/components/tours/gosaikunda-lake/StatsSection'
import Experience from '@/components/tours/gosaikunda-lake/Experience'
import Itinerary from '@/components/tours/gosaikunda-lake/Itinerary'
import RescueMissionSection from '@/components/tours/gosaikunda-lake/RescueMissionSection'
import Peaks from '@/components/tours/gosaikunda-lake/Peaks'
import PriceSection from '@/components/tours/gosaikunda-lake/PriceSection'
import Frame from '@/components/tours/gosaikunda-lake/Frame'
import Gallary from '@/components/tours/gosaikunda-lake/Gallary'
import Testimonial from '@/components/tours/gosaikunda-lake/Testimonial'
import Faq from "@/components/tours/gosaikunda-lake/Faq"
import Cta from "@/components/tours/gosaikunda-lake/Cta"

export default function page() {
  return (
    <div>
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
    </div>
  )
}
