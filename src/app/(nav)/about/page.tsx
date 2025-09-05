'use client';

import { motion } from "framer-motion";
import Image from 'next/image';
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target,  Lightbulb, BarChart3, Handshake } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 text-slate-800">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative px-6 py-16 md:px-20">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Enhanced Hero Header */}
          <header className="mb-16">
            <motion.div 
              className="flex flex-col lg:flex-row items-center lg:items-start gap-12"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative w-64 h-64 flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white">
                  <Image
                    src="/about.png"
                    alt="GreenPulse sustainability initiative"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                </div>
              </div>

              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Leading Green Innovation Since 2025
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">
                  About 
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> GreenPulse</span>
                </h1>
                
                <p className="text-xl text-slate-700 max-w-2xl leading-relaxed mb-8">
                  Where technology meets sustainability. We believe in building modern tools that help people live smarter, greener lives. From intelligent dashboards to environment-driven analytics, we&#39;re committed to impactful innovation.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">
                    🌱 Sustainable Tech
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                    📊 Data Analytics
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                    🤝 Community Driven
                  </Badge>
                </div>
              </div>
            </motion.div>
          </header>

          <Separator className="my-12 bg-gradient-to-r from-transparent via-green-300 to-transparent h-px" />

          {/* Enhanced Vision Section */}
          <section className="mb-20">
            <motion.div 
              className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-xl border border-white/20"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="relative group lg:w-2/5">
                  <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-teal-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                  <figure className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src="/vision.png"
                      alt="Vision of green cities"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                    />
                  </figure>
                </div>
                
                <div className="lg:w-3/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-green-100 rounded-2xl">
                      <Target className="w-6 h-6 text-green-600" />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900">Our Vision</h2>
                  </div>
                  
                  <p className="text-lg text-slate-700 leading-relaxed mb-6">
                    We envision a world where digital technology works in harmony with the environment — where apps not only function but inspire conscious living. Our dream is to make every citizen an active participant in building greener cities, fostering digital inclusion, and sustaining the ecological balance of our planet.
                  </p>
                  
                  <div className="flex items-center text-green-600 font-semibold">
                    <span>Learn more about our vision</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Enhanced Mission Section */}
          <section className="mb-20">
            <motion.div 
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 lg:p-12 shadow-xl border border-green-100"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
                <div className="relative group lg:w-2/5">
                  <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-green-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                  <figure className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src="/mission.png"
                      alt="Mission for sustainable innovation"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                    />
                  </figure>
                </div>
                
                <div className="lg:w-3/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-emerald-100 rounded-2xl">
                      <Lightbulb className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900">Our Mission</h2>
                  </div>
                  
                  <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
                    <p>
                      At GreenPulse, our mission is to create intuitive, engaging tools that spark real-world environmental impact. We aim to bridge the gap between awareness and action by offering platforms that are interactive, educational, and community-driven.
                    </p>
                    <p>
                      Whether it&#39;s tracking city-wide green initiatives, discovering eco-conscious local businesses, or learning through dynamic visualizations, we make sustainability accessible to all.
                    </p>
                    <p className="font-medium text-green-700 italic">
                       How can this help the planet?  — This question drives every pixel we design and every feature we build.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Enhanced Core Values */}
          <section className="mb-20">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                The principles that guide every decision we make and every solution we create
              </p>
            </motion.div>
            
            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {[
                {
                  icon: <Lightbulb className="w-8 h-8" />,
                  title: "Innovation",
                  description: "We design tools that bring nature and tech together — always user-first, always sustainable.",
                  color: "from-green-400 to-emerald-400",
                  bgColor: "from-green-50 to-emerald-50"
                },
                {
                  icon: <BarChart3 className="w-8 h-8" />,
                  title: "Transparency",
                  description: "Open data and honest systems — we build trust through clarity and accessibility.",
                  color: "from-blue-400 to-cyan-400",
                  bgColor: "from-blue-50 to-cyan-50"
                },
                {
                  icon: <Handshake className="w-8 h-8" />,
                  title: "Collaboration",
                  description: "We thrive by working with passionate minds in tech, agriculture, climate science, and education.",
                  color: "from-purple-400 to-pink-400",
                  bgColor: "from-purple-50 to-pink-50"
                }
              ].map((value, index) => (
                <Card key={index} className={`bg-gradient-to-br ${value.bgColor} border-0 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 group overflow-hidden`}>
                  <CardContent className="p-8 text-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                      {value.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 relative z-10">
                      {value.title}
                    </h3>
                    
                    <p className="text-slate-700 leading-relaxed relative z-10">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </section>

          {/* Enhanced Call-to-Action */}
          <motion.section 
            className="relative overflow-hidden rounded-3xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600"></div>
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
            
            <div className="relative p-12 lg:p-16 text-center text-white">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl lg:text-4xl font-black mb-6">
                  Ready to Make a Difference?
                </h2>
                <p className="text-xl text-green-100 mb-8 leading-relaxed">
                  Join thousands of users who are already making their cities greener, one action at a time. Be part of the sustainable future we&#39;re building together.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl text-lg">
                    Get Started Today
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  
                 <Button variant="outline" className="border-white/30 text-black hover:text-black hover:bg-white/10 font-semibold px-8 py-4 rounded-2xl backdrop-blur-sm text-lg">
                  Learn More
                </Button>

                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </main>
  );
}
