"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function Home() {
  const [platforms, setPlatforms] = useState(5)
  const [timesPerDay, setTimesPerDay] = useState(4)
  const [minutesPerCheck, setMinutesPerCheck] = useState(4)
  const [email, setEmail] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [adSpend, setAdSpend] = useState("")
  const [painPoint, setPainPoint] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px", // Increased bottom margin to trigger earlier
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        console.log("[v0] Section intersecting:", entry.target.className, entry.isIntersecting) // Added debug logging
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
          console.log("[v0] Added animate-in class to:", entry.target.className) // Added debug logging
        }
      })
    }, observerOptions)

    const sections = document.querySelectorAll(".section-animate")
    console.log("[v0] Found sections:", sections.length) // Added debug logging

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section)
      })
    }
  }, [])

  const dailyMinutes = platforms * timesPerDay * minutesPerCheck
  const dailyHours = (dailyMinutes / 60).toFixed(1)
  const weeklyHours = ((dailyMinutes * 7) / 60).toFixed(1)
  const monthlyHours = Math.round((dailyMinutes * 30) / 60)
  const annualHours = Math.round((dailyMinutes * 365) / 60)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", { email, companyName, adSpend, painPoint })
    // Handle form submission here
  }

  const scrollToBetaProgram = () => {
    const betaSection = document.getElementById("beta-program")
    if (betaSection) {
      betaSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById("calculator-section")
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header
        className={`fixed top-[42px] left-1/2 transform -translate-x-1/2 z-50 flex items-center justify-between px-6 py-4 max-w-[1280px] w-full mx-auto transition-all duration-300 rounded-3xl ${isScrolled ? "border border-[#E6E6E6] bg-white shadow-[0_4px_32px_0_rgba(0,0,0,0.04)]" : ""
          }`}
      >
        <div className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Ambient Intelligence Logo" className="w-10 h-10" />
          <span className="text-[#111111] font-medium text-lg w-full">Ambient Intelligence</span>
        </div>
        <Button
          variant="outline"
          className="border-[#7C40FF] text-[#7C40FF] hover:bg-[#F3EDFF] hover:text-[#7C40FF] bg-white rounded-2xl"
          onClick={scrollToBetaProgram}
        >
          Get Early Access
        </Button>
      </header>

      {/* Hero Section */}
      <main className="max-w-[1200px] mx-auto px-6 py-[7.5em] pt-32 min-h-screen flex flex-col justify-center relative section-animate">
        <div
          className="absolute inset-0 w-screen left-1/2 transform -translate-x-1/2"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='6' cy='6' r='1' fill='%23d1d5db' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: "12px 12px",
            backgroundColor: "white",
          }}
        />

        <div className="relative z-10 mt-20 text-left flex flex-col items-start">
          <h1 className="text-[#111111] mb-8 leading-tight text-balance leading-8 text-6xl font-semibold">
            How much <span className="font-bold">time</span> do you waste checking dashboards?
          </h1>

          <p className="text-[#6b6b6a] mb-32 max-w-2xl leading-relaxed text-2xl">
            Probably 12 times per day on 5 different platforms. That's 2+ hours of every day you can't get back.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Button
              variant="outline"
              size="lg"
              className="border-[#7C40FF] text-[#7C40FF] hover:bg-[#F3EDFF] hover:text-[#7C40FF] px-8 bg-white text-lg py-7 rounded-3xl"
              onClick={scrollToCalculator}
            >
              Calculate My Wasted Time
            </Button>
            <Button
              size="lg"
              className="bg-[#7C40FF] text-white hover:bg-[#692FE9] px-8 text-lg py-7 rounded-3xl"
              onClick={scrollToBetaProgram}
            >
              Get Early Access
            </Button>
          </div>
        </div>

        {/* Illustration image - bottom right */}
        <img
          src="/images/Illustration-1.png"
          alt="Dashboard illustration"
          className="absolute bottom-0 right-0 w-[480px] pointer-events-none select-none"
          style={{ zIndex: 1 }}
        />
      </main>

      {/* Problem Section */}
      <section className="w-full py-[7.5em] min-h-screen flex items-center bg-[rgba(249,249,249,1)]">
        <div className="max-w-[1200px] mx-auto px-6 section-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-[#7C40FF] mb-24 max-w-2xl leading-tight">
            Your dashboard addiction is costing you.
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Time Drain */}
            <div className="space-y-4 border-l-1 border-dashed border-[#D9D9D9] pl-6 relative">
              <div className="absolute left-0 top-17 w-[4px] h-5 bg-[#111111] ml-0 rounded-lg"></div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center">
                <img src="/images/clock-icon.png" alt="Clock icon" className="w-10 h-10" />
              </div>
              <h3 className="font-semibold text-[#111111] text-2xl">Time Drain</h3>
              <p className="text-[#6b6b6a] leading-relaxed text-lg">
                2.3 hours lost daily to platform switching, 67 minutes to context shifts, 30+ logins a day—draining
                focus and fueling fatigue.
              </p>
            </div>

            {/* Missed Opportunities */}
            <div className="space-y-4 border-l-1 border-dashed border-[#D9D9D9] pl-6 relative">
              <div className="absolute left-0 top-17 w-[4px] h-5 bg-[#111111] ml-0 rounded-lg"></div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center">
                <img src="/images/lightning-icon.png" alt="Lightning bolt icon" className="w-10 h-10" />
              </div>
              <h3 className="font-semibold text-[#111111] text-2xl">Missed Opportunities</h3>
              <p className="text-[#6b6b6a] leading-relaxed text-lg">
                Delayed issue detection wastes budget, loses revenue, and lets competitors get ahead.
              </p>
            </div>

            {/* Mental Exhaustion */}
            <div className="space-y-4 border-l-1 border-dashed border-[#D9D9D9] pl-6 relative">
              <div className="absolute left-0 top-17 w-[4px] h-5 bg-[#111111] ml-0 rounded-lg"></div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center">
                <img src="/images/brain-icon.png" alt="Brain icon" className="w-10 h-10" />
              </div>
              <h3 className="font-semibold text-[#111111] text-2xl">Mental Exhaustion</h3>
              <p className="text-[#6b6b6a] leading-relaxed text-lg">
                Always on edge, overwhelmed by info, no room to think—burnout builds fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator-section" className="w-full py-[7.5em] min-h-screen flex items-center bg-[#7C40FF]">
        <div className="max-w-[1200px] w-full mx-auto px-6">
          <div className="text-white max-w-[1200px] mx-auto section-animate">
            <h2 className="text-4xl z-10 md:text-5xl font-bold mb-32 section-animate">Calculate your wasted time</h2>
            {/* Absolute clock image - top left, behind content */}
            <img
              src="/images/clock.png"
              alt="Clock background"
              className="absolute top-24 left-4 z-1 w-[140px] pointer-events-none select-none"
              style={{ zIndex: 0 }}
            />
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 section-animate">

              {/* Left side - Calculator */}
              <div className="bg-white rounded-4xl p-12 text-[#111111]">
                <div className="space-y-8">
                  {/* Platforms slider */}
                  <div>
                    <label className="block text-sm font-medium mb-4">Number of marketing platforms you check</label>
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={platforms}
                        onChange={(e) => setPlatforms(Number(e.target.value))}
                        className="w-full h-2 bg-[#e6e6e6] rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-[#6b6b6a]"></span>
                        <span className="text-sm font-medium text-[#6b6b6a]">{platforms} platforms</span>
                      </div>
                    </div>
                  </div>

                  {/* Times per day slider */}
                  <div>
                    <label className="block text-sm font-medium mb-4">Average times per day you check on each</label>
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={timesPerDay}
                        onChange={(e) => setTimesPerDay(Number(e.target.value))}
                        className="w-full h-2 bg-[#e6e6e6] rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-[#6b6b6a]"></span>
                        <span className="text-sm font-medium text-[#6b6b6a]">{timesPerDay} times</span>
                      </div>
                    </div>
                  </div>

                  {/* Minutes per check slider */}
                  <div>
                    <label className="block text-sm font-medium mb-4">Average minutes per check?</label>
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="15"
                        value={minutesPerCheck}
                        onChange={(e) => setMinutesPerCheck(Number(e.target.value))}
                        className="w-full h-2 bg-[#e6e6e6] rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-[#6b6b6a]"></span>
                        <span className="text-sm font-medium text-[#6b6b6a]">{minutesPerCheck} minutes</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#a4a4a1] mt-6">*Results update automatically as you make changes.</p>
                </div>
              </div>

              {/* Right side - Statistics */}
              <div className="space-y-8">
                <div className="text-center">
                  <p className="text-[#D3B9FF] mb-4">Annual Dashboard Tax</p>
                  <div className="text-6xl md:text-7xl font-bold mb-4 text-[rgba(0,255,208,1)]">{annualHours} hrs</div>
                  <div className="w-full h-4 relative">
                    <svg viewBox="0 0 128 16" className="w-full h-full">
                      <path
                        d="M2 8 Q16 2 32 8 T64 8 T96 8 T126 8"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-[rgba(0,255,208,1)]"
                      />
                    </svg>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-lg border-b border-[#292929] pb-8 text-[#D3B9FF]">
                    You spend <span className="font-bold text-white">{dailyHours} hours daily</span> checking dashboards
                  </p>
                  <p className="text-lg border-b border-[#292929] pb-8 text-[#D3B9FF]">
                    That's <span className="font-bold text-white">{weeklyHours} hours weekly</span> of pure cognitive
                    overhead
                  </p>
                  <p className="text-lg text-[#D3B9FF]">
                    <span className="font-bold text-white">{monthlyHours} hours monthly</span> that could be strategic
                    work instead
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white/10 hover:text-gray-200 px-8 text-lg py-7 rounded-3xl"
                onClick={scrollToBetaProgram}
              >
                Get Early Access
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI features section above footer */}
      <section className="w-full py-[7.5em] min-h-screen flex items-center bg-[rgba(249,249,249,1)]">
        <div className="max-w-[1200px] mx-auto px-6 section-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-[#17532E] mb-24 max-w-2xl leading-tight">
            AI that works,
            <br />
            so you don't have to.
          </h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-x5VaTFQXR2radklHeRqhxbgDIkoNWV.png"
                alt="Woman with coffee and AI assistant"
                className="w-full max-w-md mx-auto lg:mx-0"
              />
            </div>

            <div className="space-y-8">
              <div className="space-y-16">
                {/* AI Watches Everything */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <img src="/images/eye-icon.png" alt="Eye icon" className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111111] mb-2">AI Watches Everything</h3>
                    <p className="text-[#6b6b6a] leading-relaxed">
                      Your intelligent assistant monitors all platforms 24/7, so you never have to check another
                      dashboard.
                    </p>
                  </div>
                </div>

                {/* Smart Filtering */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <img src="/images/funnel-icon.png" alt="Funnel icon" className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111111] mb-2">Smart Filtering</h3>
                    <p className="text-[#6b6b6a] leading-relaxed">
                      Only surfaces insights that actually require your attention. No noise, no information overload.
                    </p>
                  </div>
                </div>

                {/* Contextual Delivery */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <img src="/images/folder-check-icon.png" alt="Folder with checkmark icon" className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111111] mb-2">Contextual Delivery</h3>
                    <p className="text-[#6b6b6a] leading-relaxed">
                      Get your top 3 daily insights delivered to WhatsApp, Slack, or email—wherever you prefer.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beta form section */}
      <section
        id="beta-program"
        className="w-full bg-[#051E0F] pt-[7.5em] min-h-screen flex items-center"
      >
        <div className="max-w-[1200px] mx-auto px-6 text-center section-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-[#9AE6B4] mb-8 leading-tight">Join our beta program</h2>

          <p className="text-xl text-white mb-24 max-w-3xl mx-auto leading-relaxed">
            Ready to eliminate dashboard fatigue and save your time? Join our waiting list and be among the first to
            experience ambient marketing intelligence.
          </p>

          <div className="max-w-[688px] w-full mx-auto">
            <form onSubmit={handleSubmit} className="bg-white rounded-t-4xl p-16 space-y-12">
              {/* Email field */}
              <div className="text-left">
                <label htmlFor="email" className="block text-sm font-medium text-[#111111] mb-2">
                  Email address <span className="text-[#7C40FF]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-[#f9f9f9] border border-[#e6e6e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Company Name field */}
              <div className="text-left">
                <label htmlFor="company" className="block text-sm font-medium text-[#111111] mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter your company name"
                  className="w-full px-4 py-3 bg-[#f9f9f9] border border-[#e6e6e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Monthly Ad Spend dropdown */}
              <div className="text-left">
                <label htmlFor="adSpend" className="block text-sm font-medium text-[#111111] mb-2">
                  Monthly Ad Spend
                </label>
                <div className="relative">
                  <select
                    id="adSpend"
                    value={adSpend}
                    onChange={(e) => setAdSpend(e.target.value)}
                    className="w-full px-4 py-3 pr-12 bg-[#f9f9f9] border border-[#e6e6e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
                  >
                    <option value="">Select range</option>
                    <option value="<$1k">Less than $1,000</option>
                    <option value="$1k-$5k">$1,000 - $5,000</option>
                    <option value="$5k-$10k">$5,000 - $10,000</option>
                    <option value="$10k-$25k">$10,000 - $25,000</option>
                    <option value="$25k-$50k">$25,000 - $50,000</option>
                    <option value="$50k+">$50,000+</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg className="w-4 h-4 text-[#6b6b6a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Pain Point textarea */}
              <div className="text-left">
                <label htmlFor="painPoint" className="block text-sm font-medium text-[#111111] mb-2">
                  Biggest Dashboard Pain Point
                </label>
                <textarea
                  id="painPoint"
                  rows={4}
                  value={painPoint}
                  onChange={(e) => setPainPoint(e.target.value)}
                  placeholder="What frustrates you most about checking marketing dashboards?"
                  className="w-full px-4 py-3 bg-[#f9f9f9] border border-[#e6e6e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="bg-[#7C40FF] text-white hover:bg-[#692FE9] px-8 text-lg py-7 rounded-3xl"
              >
                Join Now
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#131313] text-white py-[4em] flex items-center relative">
        <div
          className="absolute top-0 left-1/2 transform -translate-x-1/2 max-w-[1200px] w-full h-[1px]"
          style={{
            background:
              "linear-gradient(270deg, rgba(255, 255, 255, 0.00) 0%, #FFF 53.37%, rgba(255, 255, 255, 0.00) 100%)",
          }}
        />
        <div className="max-w-[1200px] w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Ambient Intelligence Logo" className="w-8 h-8" />
              <span className="font-medium text-lg">Ambient Intelligence</span>
            </div>
            <Button
              variant="outline"
              className="border-[#a4a4a1] text-white bg-transparent rounded-2xl hover:bg-[#222222] hover:text-white"
              onClick={scrollToBetaProgram}
            >
              Get Early Access
            </Button>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xl text-[#a4a4a1] mb-2">Eliminate dashboard fatigue with AI.</p>
            <p className="text-sm text-[#6b6b6a]">© 2025 CNTXT AI ALL RIGHT RESERVED</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
