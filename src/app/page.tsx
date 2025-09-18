import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Text */}
      <section className="flex-1 flex items-center justify-center bg-white px-8 py-16">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Innovative <span className="text-blue-600">Web Design</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            A sleek split-screen layout for professionals.  
            Built with Next.js and TailwindCSS to deliver responsive,  
            modern, and user-focused websites.
          </p>
        </div>
      </section>

      {/* Right Side - Image */}
      <section className="relative flex-1 h-64 md:h-auto">
        <Image
          src="/home.jpg"
          alt="Creative workspace"
          fill
          className="object-cover"
          priority
        />
        {/* Optional subtle overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </section>
    </main>
  );
};

export default Home;
