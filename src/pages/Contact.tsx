import SEO from '../components/SEO';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    
    // Construct mailto link
    const subject = encodeURIComponent(`Contact Form: ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:listenrhymes@gmail.com?subject=${subject}&body=${body}`;
    
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-20">
      <SEO 
        title="Contact Us - Get in Touch" 
        description="Have a question or feedback? Contact the Sheru's Tools team. We're here to help you with any issues or tool suggestions."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-extrabold mb-8">Get in <span className="text-red-600">Touch</span></h1>
            <p className="text-zinc-400 text-xl mb-12">
              Have a suggestion for a new tool? Found a bug? Or just want to say hi? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-red-600/10 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Email Us</h4>
                  <p className="text-zinc-400">listenrhymes@gmail.com</p>
                  <p className="text-zinc-500 text-sm mt-1">We typically respond within 24-48 hours.</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-red-600/10 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Feedback</h4>
                  <p className="text-zinc-400">Your feedback helps us improve our tools for everyone.</p>
                </div>
              </div>
            </div>

            {/* AdSense Sidebar Placeholder */}
            <div className="mt-16 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
              <span className="text-xs text-zinc-600 block mb-4">ADVERTISEMENT</span>
              <div className="h-48 bg-zinc-800 rounded flex items-center justify-center">
                Sidebar Ad Space
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-zinc-800">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-600/10 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                <p className="text-zinc-400 mb-8">Thank you for reaching out. We'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 bg-zinc-800 text-white font-bold rounded-full hover:bg-zinc-700 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-red-600 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-red-600 transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Your Message</label>
                  <textarea 
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-red-600 transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                {status === 'error' && (
                  <p className="text-red-600 text-sm font-bold">Please fill in all fields correctly.</p>
                )}
                <button 
                  type="submit"
                  className="w-full py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2 group"
                >
                  Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
