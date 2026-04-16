import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const services = [
  {
    title: 'Driveways',
    description: 'Our driveways are engineered for durability and aesthetics. We ensure proper sub-base preparation and use high-quality concrete mixes to withstand heavy vehicles and Wisconsin\'s freeze-thaw cycles.',
    benefits: ['Increased property value', 'Superior durability', 'Clean, smooth finish', 'Proper drainage']
  },
  {
    title: 'Patios',
    description: 'Transform your backyard into a functional oasis. We specialize in traditional broom-finish patios, stamped concrete, and decorative borders that complement your home\'s architecture.',
    benefits: ['Low maintenance', 'Custom designs', 'Perfect for entertaining', 'Long-lasting beauty']
  },
  {
    title: 'Sidewalks & Walkways',
    description: 'Safe, level, and attractive walkways for your home or business. We handle everything from simple straight paths to complex curved designs.',
    benefits: ['Enhanced curb appeal', 'Safe walking surfaces', 'ADA compliance options', 'Clean transitions']
  },
  {
    title: 'Garage Slabs',
    description: 'A strong foundation is critical for any garage. We pour high-strength slabs designed to handle the weight of vehicles and equipment without cracking.',
    benefits: ['High load capacity', 'Vapor barrier installation', 'Smooth trowel finish', 'Reinforced with rebar']
  },
  {
    title: 'Concrete Repair',
    description: 'Don\'t let cracks or settling ruin your concrete. We offer professional repair services to extend the life of your existing surfaces.',
    benefits: ['Cost-effective', 'Prevents further damage', 'Improved safety', 'Restored appearance']
  }
];

export default function Services() {
  return (
    <div className="bg-white pt-20">
      {/* Header */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-white tracking-tight mb-6">OUR SERVICES</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professional concrete solutions for residential and commercial projects in Oshkosh, WI.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight uppercase">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                      {service.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-center justify-center gap-3">
                          <CheckCircle2 className="text-yellow-600 shrink-0" size={20} />
                          <span className="text-gray-700 font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-yellow-600 transition-all"
                    >
                      Get an Estimate <ArrowRight size={20} />
                    </Link>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-6">NOT SURE WHAT YOU NEED?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Give us a call. We're happy to discuss your project and provide professional advice on the best concrete solutions for your property.
          </p>
          <a
            href="tel:9202329308"
            className="inline-block bg-yellow-600 text-white px-10 py-5 rounded-full font-black text-xl shadow-lg hover:bg-yellow-500 transition-all"
          >
            Call 920-232-9308
          </a>
        </div>
      </section>
    </div>
  );
}
