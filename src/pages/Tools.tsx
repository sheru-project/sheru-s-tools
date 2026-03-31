import ToolCard from '../components/ToolCard';
import { toolsData } from '../constants';
import SEO from '../components/SEO';
import AdSpace from '../components/AdSpace';
import { Search } from 'lucide-react';
import { useState } from 'react';

export default function Tools() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = toolsData.filter(tool => 
    tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-20">
      <SEO 
        title="All Tools - PDF & Image Utilities" 
        description="Browse our complete collection of 20+ free online tools. From PDF merging to AI background removal, we have everything you need."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-6">Our <span className="text-red-600">Toolbox</span></h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-10">
            Professional-grade utilities for your daily digital tasks. Fast, secure, and always free.
          </p>
          
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
            <input 
              type="text" 
              placeholder="Search for a tool (e.g., 'merge', 'resize')..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-4 pl-12 pr-6 text-white focus:outline-none focus:border-red-600 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* AdSense Top Banner */}
        <AdSpace type="banner" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <div key={tool.id}>
                <ToolCard 
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  link={tool.link}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-zinc-500 text-xl">No tools found matching your search.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 text-red-600 hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>

        {/* AdSense Sidebar/Bottom Placeholder */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 prose prose-invert prose-red">
            <h2 className="text-2xl font-bold text-white mb-4">How to Use Our Tools</h2>
            <p className="text-zinc-400">
              Using Sheru's Tools is designed to be as simple as possible. Follow these three easy steps:
            </p>
            <ol className="text-zinc-400 space-y-4">
              <li><strong>Select a Tool:</strong> Choose the tool you need from our grid above. You can use the search bar to find specific utilities quickly.</li>
              <li><strong>Upload Your Files:</strong> Click the upload button or drag and drop your files directly into the browser. We support batch processing for most tools.</li>
              <li><strong>Download Results:</strong> Once the processing is complete (usually in a few seconds), click the download button to save your optimized files.</li>
            </ol>
            <p className="text-zinc-400 mt-6">
              Remember, your files are processed in a secure environment and are automatically deleted from our servers once you're done. We never store your personal data or document contents.
            </p>
          </div>
          <div className="flex flex-col">
            <AdSpace type="sidebar" />
          </div>
        </div>
      </div>
    </div>
  );
}
