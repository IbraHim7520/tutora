import { Target, ShieldCheck, Zap, Globe } from 'lucide-react';
import Image from 'next/image';

const WhyChooseUs = () => {
  const benefits = [
    {
      title: "Result Oriented",
      text: "95% of our students report grade improvements within the first 3 months.",
      icon: Target
    },
    {
      title: "Safe & Secure",
      text: "Encrypted payments and verified tutor backgrounds for your peace of mind.",
      icon: ShieldCheck
    },
    {
      title: "Instant Access",
      text: "No waitlists. Browse, book, and start learning in minutes.",
      icon: Zap
    },
    {
      title: "Global Community",
      text: "Learn from experts worldwide, anytime that fits your schedule.",
      icon: Globe
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left Side: Visual Stats */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-64 bg-indigo-600 rounded-3xl flex items-center justify-center p-8 text-white shadow-xl shadow-indigo-200">
                  <div>
                    <p className="text-5xl font-bold mb-2">15k+</p>
                    <p className="text-indigo-100 font-medium tracking-wide">Active Students</p>
                  </div>
                </div>
                <div className="relative h-48 w-full overflow-hidden rounded-3xl">
                  <Image
                    fill
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&fit=crop"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    alt="Study Group"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-12">
                <div className="relative h-48 w-full overflow-hidden rounded-3xl">
                  <Image
                    fill
                    src="https://images.unsplash.com/photo-1523240715639-99a80840c80d?w=400&fit=crop"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    alt="Laptop"
                  />
                </div>
                <div className="h-64 bg-white rounded-3xl shadow-xl flex items-center justify-center p-8 border border-gray-100">
                  <div>
                    <p className="text-5xl font-bold text-gray-900 mb-2">98%</p>
                    <p className="text-gray-500 font-medium tracking-wide">Satisfaction Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Benefits */}
          <div className="lg:pl-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
              Why thousands of students <br />
              <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">trust our platform</span>
            </h2>

            <div className="space-y-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-1">
                    <b.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{b.title}</h4>
                    <p className="text-gray-500 leading-relaxed max-w-md">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;