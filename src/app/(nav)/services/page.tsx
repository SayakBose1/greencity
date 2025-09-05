"use client";

import { motion } from "framer-motion";
import { Leaf, Bot, Cloud, Recycle } from "lucide-react";
import Image from "next/image";

const services = [
  {
    title: "AI for Environmental Monitoring",
    description:
      "Leverage powerful AI tools that monitor environmental factors such as air quality, water purity, and soil health. Our intelligent solutions provide real-time alerts and actionable insights, empowering local communities to act swiftly and responsibly.",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1200&q=80",
    icon: Cloud,
  },
  {
    title: "Smart Agriculture Solutions",
    description:
      "Modernize traditional farming with IoT-powered sensors and AI-driven dashboards. Get precise weather predictions, crop health assessments, and irrigation planning — all aimed at increasing yield and sustainability while reducing waste.",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    icon: Leaf,
  },
  {
    title: "Green Waste Management Tools",
    description:
      "Our platform helps municipal bodies and communities to track, segregate, and process waste efficiently. Use predictive analytics to optimize pickup routes, minimize landfill usage, and boost recycling rates through clean dashboards.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
    icon: Recycle,
  },
  {
    title: "Sustainability Chatbot Assistant",
    description:
      "Interact with our smart chatbot that answers queries about sustainability practices, local green events, and environment laws. Whether you're a student, a resident, or an official — get 24/7 support on eco-conscious actions.",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80",
    icon: Bot,
  },
];

const ServicesPage = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-green-50 min-h-screen">
      {/* Enhanced Hero Section */}
      <div className="relative py-16 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5 rounded-3xl"></div>
        <motion.div
          className="relative max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Green Solutions &
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Services</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore the range of eco-friendly services we offer to make our city greener and more sustainable through innovative technology.
          </p>
        </motion.div>
      </div>

      {/* Services Section */}
      <div className="px-6 md:px-12 lg:px-24 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-10 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white rounded-xl shadow-2xl p-6 flex flex-col md:flex-row gap-6 hover:scale-[1.01] hover:shadow-green-300 transition-all duration-300"
                >
                  <div className="md:w-1/2 w-full h-64 relative rounded-lg overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="md:w-1/2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className="text-green-600 w-6 h-6" />
                        <h2 className="text-xl font-semibold">
                          {service.title}
                        </h2>
                      </div>
                      <p className="text-sm text-gray-600">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
