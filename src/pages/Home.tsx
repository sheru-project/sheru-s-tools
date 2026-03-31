import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Shield, Heart, ArrowRight, CheckCircle } from 'lucide-react';
import ToolCard from '../components/ToolCard';
import { toolsData } from '../constants';
import SEO from '../components/SEO';
import AdSpace from '../components/AdSpace';

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Are Sheru's Tools really free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all tools on Sheru's Tools are 100% free to use. We do not require any subscription or payment for our core PDF and image manipulation services."
        }
      },
      {
        "@type": "Question",
        "name": "Is it safe to upload my files here?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We prioritize your privacy. All uploaded files are processed securely and are automatically deleted from our servers after processing. We do not store or share your data."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to install any software?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No installation is required. Sheru's Tools is a web-based platform that works directly in your browser on any device, including Windows, Mac, Linux, iOS, and Android."
        }
      },
      {
        "@type": "Question",
        "name": "What is the maximum file size allowed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We support files up to 50MB for most tools. This limit ensures fast processing times and a smooth experience for all users."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use these tools on my mobile phone?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our website is fully mobile-responsive. You can easily merge PDFs or resize images directly from your smartphone or tablet."
        }
      }
    ]
  };

  return (
    <div className="pb-20">
      <SEO 
        title="Free Online PDF & Image Tools" 
        description="Sheru's Tools offers 20+ free online tools to merge, split, compress PDFs and edit images. Fast, secure, and no installation required."
        schema={faqSchema}
      />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6"
          >
            Free Online <span className="text-red-600">PDF & Image</span> Tools
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-xl md:text-2xl max-w-3xl mx-auto mb-10"
          >
            The fastest way to manage your documents and images. No sign-up, no hidden fees, just powerful tools at your fingertips.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/tools" 
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all flex items-center gap-2 group"
            >
              Explore All Tools <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#features" 
              className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-800 transition-all"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-600 transition-all">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Blazing Fast</h3>
              <p className="text-zinc-400">Our high-performance servers process your files in milliseconds. No more waiting around.</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-600 transition-all">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">100% Secure</h3>
              <p className="text-zinc-400">End-to-end encryption and automatic file deletion ensure your privacy is never compromised.</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-600 transition-all">
              <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Always Free</h3>
              <p className="text-zinc-400">No subscriptions, no watermarks. We believe professional tools should be accessible to everyone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Popular Tools</h2>
              <p className="text-zinc-400">Start with our most used PDF and image utilities.</p>
            </div>
            <Link to="/tools" className="text-red-600 font-bold hover:underline flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {toolsData.slice(0, 8).map((tool) => (
              <div key={tool.id}>
                <ToolCard 
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  link={tool.link}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense In-Content */}
      <div className="max-w-7xl mx-auto px-4">
        <AdSpace type="in-content" />
      </div>

      {/* FAQ Section */}
      <section className="py-32 bg-zinc-950/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Expert Answers to Your Questions</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto text-lg">Everything you need to know about our high-performance document and image processing tools.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqSchema.mainEntity.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900/30 border border-zinc-800/50 p-8 rounded-[2.5rem] hover:border-red-600/20 transition-all group"
              >
                <div className="w-12 h-12 bg-red-600/5 text-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{item.name}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.acceptedAnswer.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate SEO Content Section */}
      <section className="py-32 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-invert prose-red">
          <h2 className="text-5xl font-bold mb-12 text-white text-center tracking-tighter">The Future of Online Document Management</h2>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-3xl font-bold text-red-600 mb-6">Unmatched PDF Processing Power</h3>
              <p className="text-xl text-zinc-400 leading-relaxed">
                Sheru's Tools isn't just another website; it's a high-performance engine designed for the modern digital landscape. Our <strong>PDF tools</strong> are built on the latest web standards, allowing for lightning-fast merging, splitting, and compression without ever compromising the integrity of your data. We understand that your documents are your lifeblood, which is why we've engineered our platform to handle even the most complex PDF structures with ease.
              </p>
              <p className="text-zinc-500">
                Whether you're looking to <strong>Merge PDF</strong> files for a major presentation or need to <strong>Compress PDF</strong> documents to meet strict email size limits, our algorithms ensure that your files remain crisp and professional. Our <strong>PDF to Word</strong> and <strong>Word to PDF</strong> converters maintain formatting with incredible accuracy, saving you hours of manual re-typing.
              </p>
            </div>

            <div className="bg-zinc-900/20 p-12 rounded-[3rem] border border-zinc-800/30">
              <h3 className="text-3xl font-bold text-white mb-6">Next-Generation Image Optimization</h3>
              <p className="text-xl text-zinc-400 leading-relaxed">
                Images are the visual language of the internet, but they can also be its biggest burden. At Sheru's Tools, we provide the ultimate <strong>Image Compressor</strong> and <strong>Format Converter</strong>. Our tools allow you to switch between <strong>JPG, PNG, and WebP</strong> instantly, ensuring your website or project stays fast and modern.
              </p>
              <p className="text-zinc-500">
                Our AI-powered <strong>Remove Background</strong> tool brings professional-grade editing to your browser, while our <strong>Resize Image</strong> and <strong>Crop Image</strong> utilities give you pixel-perfect control. We also offer specialized tools like <strong>Add Watermark</strong> to help you protect your creative work and build your brand identity effortlessly.
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-red-600 mb-6">Privacy-First, Client-Side Architecture</h3>
              <p className="text-xl text-zinc-400 leading-relaxed">
                What truly sets Sheru's Tools apart is our commitment to your privacy. Unlike traditional online tools that process your files on their servers, we leverage <strong>Client-Side Processing</strong>. This means your files stay on your device. We use your browser's own power to perform complex calculations, ensuring that your sensitive data never touches the cloud.
              </p>
              <p className="text-zinc-500">
                This architecture doesn't just make us more secure; it makes us faster. By eliminating the need to upload and download large files for processing, we provide near-instant results. It's a premium experience that respects your time and your data sovereignty.
              </p>
            </div>

            <div className="text-center py-16 border-y border-zinc-900">
              <h4 className="text-2xl font-bold mb-6">Join the Productivity Revolution</h4>
              <p className="text-zinc-500 mb-10">Experience the most professional, secure, and free tool suite on the web today.</p>
              <Link to="/tools" className="inline-block px-12 py-5 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-2xl shadow-red-600/30 hover:scale-105 active:scale-95">
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
