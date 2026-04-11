import React from 'react';
import { Award, CheckCircle, Star, BadgeCheck } from 'lucide-react';
import Image from 'next/image';

const TeacherHighlight = () => {
  const teachers = [
    {
      name: "Dr. Sarah Chen",
      role: "Senior Mathematics Tutor",
      specialty: "Calculus & Linear Algebra",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop",
      badge: "PhD Holder",
      rating: "5.0"
    },
    {
      name: "Prof. James Wilson",
      role: "Physics Specialist",
      specialty: "Quantum Mechanics & Optics",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop",
      badge: "10+ Yrs Exp",
      rating: "4.9"
    },
    {
      name: "Ibrahim Al-Sayed",
      role: "CSE Lecturer",
      specialty: "Data Structures & Algorithms",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
      badge: "Industry Pro",
      rating: "4.9"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Award size={20} className="text-indigo-600" />
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest">
              Our Elite Faculty
            </h2>
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Learn from Industry Leaders
          </h3>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            Our tutors aren't just teachers; they are researchers, developers, and experts
            currently shaping their respective fields.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {teachers.map((t, i) => (
            <div key={i} className="group flex flex-col">
              <div className="relative h-[450px] w-full overflow-hidden rounded-[2.5rem] shadow-2xl shadow-gray-200">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
                      {t.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    <h4 className="text-2xl font-bold">{t.name}</h4>
                    <BadgeCheck size={20} className="text-indigo-400 fill-indigo-400/10" />
                  </div>
                  <p className="text-indigo-200/90 font-medium text-sm mt-1">{t.role}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between px-4">
                <div className="flex flex-col">
                  <span className="text-xs text-indigo-600 font-bold uppercase tracking-tighter mb-1">Specialty</span>
                  <p className="text-gray-900 font-bold text-sm leading-tight">{t.specialty}</p>
                </div>

                <div className="bg-amber-50 px-3 py-2 rounded-2xl flex items-center gap-1.5 border border-amber-100">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-black text-amber-700">{t.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeacherHighlight;