
import React from 'react'
import { assets } from '../assets/assets'

function Header() {
  return (
    <div className="w-full">

      {/* Main Hero Section */}
      <section className="relative min-h-[450px] md:min-h-[470px] overflow-hidden">

        {/* Background Image */}
        <img
          src={assets.home_banner}
          alt="Business background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center
          min-h-[450px] md:min-h-[470px] px-6 md:px-12">

          <p className="text-xs font-semibold tracking-wider text-white mb-5">
            BUSINESS & STRATEGY JOURNAL
          </p>

          <h1 className="text-3xl md:text-5xl font-bold
            text-[#FFF8EF] max-w-2xl leading-tight">
            Clarity for Operators Building Enduring Companies
          </h1>

          <p className="text-sm md:text-base text-white/90
            max-w-xl mt-5 leading-relaxed">
            Field notes on capital allocation, commercial strategy,
            financial discipline and quiet leadership - published
            weekly for founders and executives.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-6">

            <button className="bg-[#FFF8EF] text-[#24160F]
              px-5 py-3 rounded-full text-sm font-medium
              hover:bg-white transition">
              Explore Essays 
            </button>

            

          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-[#FFF8F2] px-5 md:px-12 py-6">

        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">

          <div className="flex items-center gap-3 bg-white
            border border-[#D8CEC4] rounded-full px-4 py-3 flex-1">

            

            <input
              type="text"
              placeholder="Search.."
              className="w-full outline-none text-sm bg-transparent"
            />

          </div>

          <button className="bg-[#24160F] text-white px-6 py-3
            rounded-full text-sm font-medium hover:bg-[#493024]">
            Search
          </button>

        </div>
      </section>

    </div>
  )
}

export default Header
