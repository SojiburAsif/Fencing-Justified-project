"use client";
import React from 'react'
import WhySection from './Components/Why'
import Products from './Components/Products'
import Customers from './Components/Customers'
import Branches from './Components/Branches'
import Marquee from './Components/Marque'
import Hero from './Components/Hero';

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <Products></Products>
      <WhySection></WhySection>
      <Marquee></Marquee>
      <Customers></Customers>
      <Branches></Branches>
    </div>
  )
}
