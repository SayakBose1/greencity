'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, BookOpenCheck, Video, Clock, Eye, Download, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const sections = [
  {
    title: 'Articles',
    items: [
      {
        title: 'How Renewable Energy is Changing the World',
        desc: 'Explore how solar, wind, and hydro power are transforming energy consumption and creating sustainable communities.',
        image: '/mission.png',
        link: '/articles/renewable-energy',
        readTime: '8 min read',
        views: '2.4k views',
        featured: true,
      },
      {
        title: 'The Impact of Plastic Waste on Oceans',
        desc: 'Learn about plastic pollution and discover actionable steps you can take to minimize your environmental footprint.',
        image: '/mil2.png',
        link: '/articles/plastic-pollution',
        readTime: '6 min read',
        views: '1.8k views',
        featured: false,
      },
    ],
    icon: <BookOpenCheck className="text-emerald-600 w-6 h-6" />,
    color: 'emerald',
    bgColor: 'from-emerald-50 to-green-50',
  },
  {
    title: 'Guides',
    items: [
      {
        title: 'Step-by-Step Composting Guide',
        desc: 'Start composting at home and reduce your kitchen waste sustainably with our comprehensive beginner-friendly guide.',
        image: '/compose.png',
        link: '/guides/composting',
        readTime: '12 min read',
        views: '5.2k views',
        featured: true,
      },
      {
        title: 'Green Living in Apartments',
        desc: 'Easy changes for city dwellers to live an eco-conscious life without compromising on style or convenience.',
        image: '/vision.png',
        link: '/guides/green-living',
        readTime: '10 min read',
        views: '3.1k views',
        featured: false,
      },
    ],
    icon: <Download className="text-blue-600 w-6 h-6" />,
    color: 'blue',
    bgColor: 'from-blue-50 to-indigo-50',
  },
  {
    title: 'Informational Videos',
    items: [
      {
        title: 'Recycling 101',
        desc: 'Short animated guide to what can and can\'t be recycled, making waste management simple and effective.',
        image: '/hi.png',
        link: 'https://www.youtube.com/watch?v=Recycling101',
        readTime: '4 min watch',
        views: '12k views',
        featured: false,
      },
      {
        title: 'Sustainable Farming Techniques',
        desc: 'A comprehensive documentary on climate-resilient farming practices that are revolutionizing agriculture.',
        image: '/lu.png',
        link: 'https://www.youtube.com/watch?v=FarmingTechniques',
        readTime: '25 min watch',
        views: '8.7k views',
        featured: true,
      },
    ],
    icon: <Video className="text-red-500 w-6 h-6" />,
    color: 'red',
    bgColor: 'from-red-50 to-pink-50',
  },
  {
    title: 'External Resources',
    items: [
      {
        title: 'United Nations - Sustainable Development',
        desc: 'Global goals and initiatives for a better planet. Access comprehensive data and reports on sustainability.',
        image: '/goal.png',
        link: 'https://sdgs.un.org/goals',
        readTime: 'External site',
        views: '25k+ visits',
        featured: true,
      },
      {
        title: 'WWF - Environmental Education',
        desc: 'Learn more about conservation and biodiversity through world-class educational resources and research.',
        image: '/ww.png',
        link: 'https://www.worldwildlife.org/',
        readTime: 'External site',
        views: '18k+ visits',
        featured: false,
      },
    ],
    icon: <ExternalLink className="text-purple-600 w-6 h-6" />,
    color: 'purple',
    bgColor: 'from-purple-50 to-indigo-50',
  },
];

const ServicesPage = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-green-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative py-16 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5 rounded-3xl"></div>
        <motion.div
          className="relative max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Learning 
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Resources</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover comprehensive guides, articles, and videos to help you live more sustainably and make a positive environmental impact.
          </p>
        </motion.div>
      </div>

      {/* Resources Sections */}
      <div className="px-6 md:px-12 lg:px-24 pb-16 space-y-16">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Section Header */}
            <div className={`bg-gradient-to-r ${section.bgColor} rounded-2xl p-6 border border-${section.color}-200/50`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 bg-white rounded-xl shadow-md border border-${section.color}-200/50`}>
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900">{section.title}</h2>
                  <p className="text-slate-600 mt-1">
                    {section.items.length} resources available
                  </p>
                </div>
              </div>
            </div>

            {/* Resource Cards */}
            <div className="grid gap-8">
              {section.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/60 hover:border-green-200"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.2 }}
                >
                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      ⭐ Featured
                    </div>
                  )}

                  <div className="flex flex-col lg:flex-row">
                    {/* Content Section */}
                    <div className="flex-1 p-8 lg:p-12">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 group-hover:text-green-700 transition-colors duration-200 leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-slate-600 mt-3 leading-relaxed text-lg">
                            {item.desc}
                          </p>
                        </div>

                        {/* Meta Information */}
                        <div className="flex items-center space-x-6 text-sm text-slate-500">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{item.readTime}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Eye className="w-4 h-4" />
                            <span>{item.views}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Heart className="w-4 h-4 text-red-400" />
                            <span>Save</span>
                          </div>
                        </div>

                        {/* Action Button */}
                        <Link
                          href={item.link}
                          target={item.link.startsWith('http') ? '_blank' : '_self'}
                          className="group/btn inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                        >
                          <span>
                            {section.title === 'Guides' ? 'View Guide' : 
                             section.title === 'Informational Videos' ? 'Watch Video' :
                             section.title === 'External Resources' ? 'Visit Site' : 'Read Article'}
                          </span>
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    {/* Image Section */}
                    <div className="lg:w-2/5 relative">
                      <div className="relative h-64 lg:h-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 40vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-black/5"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        className="mx-6 md:mx-12 lg:mx-24 mb-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative">
          <h2 className="text-3xl font-black mb-4">Can&#39;t Find What You&#39;re Looking For?</h2>
          <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            We&#39;re constantly adding new resources. Get notified when we publish new content that matches your interests.
          </p>
          <button className="bg-white text-green-600 font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-colors duration-200 shadow-lg hover:shadow-xl">
            Subscribe for Updates
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ServicesPage;
