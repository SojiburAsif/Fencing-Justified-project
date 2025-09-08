import React from 'react'
import WhySection from './Components/Why'
import Products from './Components/Products'
import Customers from './Components/Customers'
import Branches from './Components/Branches'

export default function Home() {
  return (
    <div>
      <Products></Products>
      <WhySection></WhySection>
      <Customers></Customers>
      <Branches></Branches>
    </div>
  )
}
