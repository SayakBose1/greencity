'use client';

import Carousel from "../components/carousel";
import Image from "next/image";
import Link from "next/link";
import { Leaf, ArrowRight, Users, Calendar, Download, Twitter, Linkedin, Instagram, Github } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-green-50 min-h-screen font-inter text-slate-800 antialiased">
      {/* 🌿 Hero Banner Section - Light Green Version */}
      <section className="relative w-full bg-gradient-to-br from-green-300 via-emerald-200 to-teal-300 text-slate-800 py-24 px-6 md:px-16 lg:px-24 grid lg:grid-cols-2 items-center gap-16 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-32 right-16 w-24 h-24 bg-white/20 rounded-full blur-lg animate-bounce"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/20 rounded-full blur-md animate-ping"></div>
        </div>
        
        {/* Left Content */}
        <div className="flex flex-col justify-center space-y-8 relative z-10">
          <div className="inline-flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium w-fit">
            <span className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></span>
            Green Solutions Platform
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight text-slate-900">
            Mapping the
            <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Future
            </span>
            of Green Cities
          </h1>
          
          <p className="text-xl lg:text-2xl text-slate-700 max-w-2xl font-medium leading-relaxed">
            Build smarter, greener, and more sustainable cities with interactive tools, real-time insights, and data-driven recommendations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              href="/map" 
              className="group inline-flex items-center justify-center bg-green-600 text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 text-lg hover:bg-green-700"
            >
              <span className="mr-3 text-2xl">🌍</span>
              Explore Green Pulse
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="group inline-flex items-center justify-center bg-white/80 backdrop-blur-sm border border-slate-300 text-slate-700 font-semibold px-8 py-4 rounded-2xl hover:bg-white transition-all duration-300 text-lg">
              <span className="mr-2">▶️</span>
              Watch Demo
            </button>
          </div>
        </div>
        
        {/* Right: Enhanced Carousel */}
        <div className="relative w-full max-w-2xl mx-auto lg:ml-auto z-10">
          <div className="relative p-4 bg-white/40 backdrop-blur-lg rounded-3xl border border-white/40 shadow-2xl">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Carousel />
            </div>
            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-white text-green-700 px-4 py-2 rounded-xl shadow-lg font-bold text-sm border border-green-200 z-10">
              12,000+ Cities Mapped
            </div>
          </div> 
        </div>
      </section>

      {/* 📊 Stats Section */}
      <section className="bg-white py-16 px-6 md:px-16 border-b border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "12K+", label: "Cities Mapped", icon: "🏙️" },
            { number: "850K+", label: "Green Spaces", icon: "🌳" },
            { number: "2.3M+", label: "Community Members", icon: "👥" },
            { number: "98%", label: "User Satisfaction", icon: "⭐" }
          ].map((stat, i) => (
            <div key={i} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-slate-900 mb-1">{stat.number}</div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 🗣️ Modern Testimonials */}
      <section className="bg-gradient-to-b from-white to-slate-50 py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Voices of Change
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              See how communities worldwide are transforming their cities with our platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "The Green Pulse project helped our school discover local eco-heroes and green sites! It's incredible how technology can connect us with nature.",
                name: "Aanya S.",
                role: "Student Ambassador",
                image: "/avatar1.png",
                rating: 5,
              },
              {
                quote: "We're using Green Pulse as part of our urban development plans—it's incredibly insightful and has revolutionized our approach.",
                name: "Rajesh K.",
                role: "Urban Planner",
                image: "/avatar2.png",
                rating: 5,
              },
              {
                quote: "An amazing platform to connect people with sustainable living solutions. The recommendations are incredibly accurate and helpful!",
                name: "Raj D.",
                role: "Environmental Blogger",
                image: "/avatar3.png",
                rating: 5,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="flex items-center mb-6">
                  <div className="relative w-16 h-16 mr-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="rounded-full object-cover border-3 border-emerald-200 shadow-md"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">{item.name}</h4>
                    <p className="text-slate-600 text-sm">{item.role}</p>
                    <div className="flex mt-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-sm">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <p className="text-slate-700 leading-relaxed text-base">
                  &quot;{item.quote}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 📅 Enhanced Events & Resources */}
      <section className="bg-slate-50 py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Events & Resources
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Join our community events and access powerful tools to build greener cities
            </p>
          </div>
          
          {/* Resource Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Green City Hackathon",
                desc: "Work alongside urban planners and students to prototype smart green solutions. Join local and global sessions.",
                meta: "August 18–20, 2025",
                icon: <Calendar className="w-6 h-6" />,
                color: "from-emerald-500 to-teal-500",
                textColor: "text-emerald-600"
              },
              {
                title: "Urban Greening Toolkit",
                desc: "Free comprehensive PDF guide to transform streets, schools, and rooftops into thriving green zones.",
                meta: "PDF Download • 12MB",
                icon: <Download className="w-6 h-6" />,
                color: "from-blue-500 to-indigo-500",
                textColor: "text-blue-600"
              },
              {
                title: "Eco Mapping 101 (Live)",
                desc: "Interactive online workshop teaching communities how to map parks, resources, and green infrastructure effectively.",
                meta: "Webinar • Sept 5, 2025",
                icon: <Users className="w-6 h-6" />,
                color: "from-purple-500 to-pink-500",
                textColor: "text-purple-600"
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-r ${item.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                
                <h3 className={`text-2xl font-bold mb-4 ${item.textColor} group-hover:text-slate-900 transition-colors`}>
                  {item.title}
                </h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {item.desc}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">{item.meta}</span>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
          
          {/* Enhanced CTA Section */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl overflow-hidden shadow-2xl">
            <div className="flex flex-col lg:flex-row">
              {/* Image */}
              <div className="w-full lg:w-1/2 h-80 lg:h-auto relative">
                <Image
                  src="/lead.png"
                  alt="Green community collaboration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-emerald-600/20"></div>
              </div>
              
              {/* Content */}
              <div className="w-full lg:w-1/2 p-12 flex flex-col justify-center text-white">
                <h3 className="text-3xl lg:text-4xl font-black mb-6 leading-tight">
                  Empower Local Communities with
                  <span className="block text-yellow-300">Actionable Ideas</span>
                </h3>
                
                <p className="text-emerald-50 text-lg mb-8 leading-relaxed">
                  From composting drives to solar-powered public spaces — discover how people are shaping greener futures, one block at a time.
                </p>
                
                <Link 
                  href="/leaderboard" 
                  className="group inline-flex items-center justify-center bg-white text-emerald-600 font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg w-fit"
                >
                  🌍 View Community Leaderboard
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌍 Compact Professional Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-500 rounded-xl">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black">Green Pulse</span>
            </div>
            
            <p className="text-slate-300 max-w-xl text-base">
              Join our global mission to make cities more livable, resilient, and connected through sustainable practices.
            </p>
            
            {/* Social Links with Proper Icons */}
            <div className="flex gap-4">
              {[
                { name: 'Twitter', Icon: Twitter, href: 'https://twitter.com' },
                { name: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com' },
                { name: 'Instagram', Icon: Instagram, href: 'https://instagram.com' },
                { name: 'GitHub', Icon: Github, href: 'https://github.com' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-slate-800 hover:bg-emerald-500 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            
            <div className="pt-4 border-t border-slate-800 w-full text-center">
              <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Green Pulse. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
