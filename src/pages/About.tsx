import React from 'react';
import { motion } from 'motion/react';
import { Heart, Users, ShieldCheck, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-gray-900 overflow-hidden text-center">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
            LOCALLY OWNED. <br />
            <span className="text-yellow-500">COMMUNITY FOCUSED.</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Stafford Construction Co. is more than just a concrete company. We're your neighbors in Oshkosh, dedicated to building a stronger community one slab at a time.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-full">
              <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tight uppercase">OUR STORY</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded right here in Oshkosh, Wisconsin, Stafford Construction Co. is owned and operated by Randy. We began with a simple mission: to provide high-quality concrete services with a personal touch. We saw a need for a contractor who combines the expertise of a large firm with the care and communication of a local family business.
                </p>
                <p>
                  Over the years, Randy has built a reputation for being professional, reliable, and easy to work with. Whether it's a small sidewalk repair or a massive new driveway, we approach every job with the same level of attention to detail and commitment to excellence.
                </p>
                <p>
                  We take pride in our work because we live here too. When we finish a project, we know we're not just pouring concrete—we're helping our neighbors improve their homes and their lives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">OUR CORE VALUES</h2>
            <div className="w-20 h-1.5 bg-yellow-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Attention to Detail',
                desc: 'We don\'t cut corners. From the sub-base to the final finish, every step is executed with precision.',
                icon: <ShieldCheck className="text-yellow-600" size={40} />
              },
              {
                title: 'Customer Relationships',
                desc: 'We believe in clear communication and building trust. Your satisfaction is our top priority.',
                icon: <Heart className="text-yellow-600" size={40} />
              },
              {
                title: 'Local Pride',
                desc: 'As an Oshkosh-based business, we\'re proud to serve our local community and surrounding areas.',
                icon: <MapPin className="text-yellow-600" size={40} />
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
                <div className="flex justify-center mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Personal Touch */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Users className="mx-auto text-yellow-600 mb-8" size={64} />
          <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">SMALL OR LARGE, WE DO IT ALL</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            One of the things our customers love most is our willingness to take on any project. Whether you need a small patch or a complete property overhaul, you'll get the same professional service and high-quality results.
          </p>
        </div>
      </section>
    </div>
  );
}
