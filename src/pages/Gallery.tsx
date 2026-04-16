import React from 'react';
import { motion } from 'motion/react';
import { Camera, Maximize2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const projects = [
  {
    title: 'Residential Walkway',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1590053132604-6868ef5ff739?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  },
  {
    title: 'Backyard Concrete Patio',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1516533075015-a3838414c3ca?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  },
  {
    title: 'Side House Walkway',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  },
  {
    title: 'Garage Entrance Slab',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  },
  {
    title: 'Curved Garden Path',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  },
  {
    title: 'Main Entrance Walkway',
    location: 'Oshkosh, WI',
    image: 'https://images.unsplash.com/photo-1590053132604-6868ef5ff739?auto=format&fit=crop&q=80&w=1000',
    category: 'Concrete'
  }
];

export default function Gallery() {
  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Camera className="mx-auto text-yellow-500 mb-6" size={48} />
          <h1 className="text-5xl font-black text-white tracking-tight mb-6 uppercase">PROJECT GALLERY</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Visual proof of our commitment to quality. Browse our recent concrete projects in the Oshkosh area.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                key={idx}
                className="group relative overflow-hidden rounded-3xl bg-gray-100 aspect-[4/5]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-black text-white mb-1 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm flex items-center gap-2">
                    <MapPin size={14} /> {project.location}
                  </p>
                </div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 text-white">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-6 uppercase">READY FOR YOUR OWN PROJECT?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Let's add your home to our gallery of successful projects. Contact us today for a free estimate.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gray-900 text-white px-10 py-5 rounded-full font-black text-xl shadow-xl hover:bg-yellow-600 transition-all"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
