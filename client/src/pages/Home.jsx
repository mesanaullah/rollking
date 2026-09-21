import React from 'react'
import Hero from '../components/Home/Hero'
import ServiceInfoBar from '../components/Home/ServiceInfoBar'
import HowItWorks from '../components/Home/HowItWorks'
import PopularRolls from '../components/Home/PopularRolls'
import BrandBanner from '../components/Home/BrandBanner'

const Home = () => {
    return (
        <div>
            <Hero />
            <ServiceInfoBar />
            <HowItWorks />
            <PopularRolls />
            <BrandBanner />
        </div>
    )
}

export default Home
