import SEO from '../components/SEO';
import { Target, Eye, ShieldCheck, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="py-20">
      <SEO 
        title="About Us - Our Mission & Vision" 
        description="Learn more about Sheru's Tools. We are dedicated to providing free, high-quality online utilities for PDF and image management."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-extrabold mb-8 text-center">About <span className="text-red-600">Sheru's Tools</span></h1>
        
        <div className="prose prose-invert prose-red max-w-none">
          <p className="text-xl text-zinc-300 leading-relaxed mb-12 text-center">
            Welcome to <strong>Sheru's Tools</strong>, the world's most advanced, privacy-focused, and completely free online utility platform. We provide high-performance PDF and image processing tools designed to empower professionals, students, and creators worldwide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-zinc-900/30 border border-zinc-800/50 p-10 rounded-[3rem]">
              <Target className="text-red-600 mb-6" size={40} />
              <h3 className="text-2xl font-bold text-white mb-6">Our Vision</h3>
              <p className="text-zinc-500">
                We envision a web where professional-grade digital tools are accessible to everyone without the burden of subscriptions, watermarks, or data privacy concerns. Our mission is to democratize document and image management by providing a secure, client-side alternative to traditional cloud-based services.
              </p>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800/50 p-10 rounded-[3rem]">
              <Eye className="text-red-600 mb-6" size={40} />
              <h3 className="text-2xl font-bold text-white mb-6">Our Story</h3>
              <p className="text-zinc-500">
                Sheru's Tools was born out of a simple frustration: the lack of high-quality, truly free online tools that respect user privacy. Most "free" tools either add intrusive watermarks, limit file sizes, or upload your sensitive data to unknown servers. We decided to build a platform that changes that—leveraging modern browser power to keep your files on your machine.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-8">What Makes Us Different?</h2>
          <div className="space-y-12 mb-20">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-3">Uncompromising Privacy</h4>
                <p className="text-zinc-500">
                  Privacy isn't just a feature; it's our foundation. By using client-side processing, your files never leave your browser. This means your sensitive legal documents, personal photos, and business reports are never stored on our servers. You have total control over your data at all times.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                < Award size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-3">High-Performance Engineering</h4>
                <p className="text-zinc-500">
                  We've optimized every aspect of our platform for speed. By eliminating the upload and download cycles required by cloud-based tools, we provide near-instant results. Our tools are built using the latest web standards, ensuring a smooth, premium experience on any device.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                <Users size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-3">Community-Driven Innovation</h4>
                <p className="text-zinc-500">
                  Sheru's Tools is built for you. We constantly listen to user feedback to improve our existing tools and develop new ones. Our commitment is to remain 100% free forever, supported by subtle, non-intrusive advertising that doesn't compromise your user experience.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-12 rounded-[3rem] text-center">
            <h3 className="text-3xl font-bold mb-6">Join Our Journey</h3>
            <p className="text-zinc-500 mb-10 max-w-2xl mx-auto">
              We're constantly expanding our toolbox to help you stay productive. If you have a suggestion for a new tool or want to share your experience, we'd love to hear from you.
            </p>
            <a href="/contact" className="inline-block px-12 py-5 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-2xl shadow-red-600/30">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
