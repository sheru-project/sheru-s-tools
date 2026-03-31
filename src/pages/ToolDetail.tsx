import { useParams, Link, Navigate } from 'react-router-dom';
import React, { useState, useRef, useCallback } from 'react';
import { toolsData } from '../constants';
import SEO from '../components/SEO';
import AdSpace from '../components/AdSpace';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Upload, Download, Info, ShieldCheck, Zap, Loader2, CheckCircle2, AlertCircle, FileText, Trash2 } from 'lucide-react';
import { processTool, ToolProgress } from '../services/toolService';

export default function ToolDetail() {
  const { toolId } = useParams();
  const tool = toolsData.find(t => t.id === toolId);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [resizePercent, setResizePercent] = useState(50);
  const [watermarkText, setWatermarkText] = useState("Sheru's Tools");
  const [chatMessage, setChatMessage] = useState('');
  const [status, setStatus] = useState<ToolProgress>({
    status: 'idle',
    progress: 0,
    message: ''
  });

  if (!tool) {
    return <Navigate to="/tools" replace />;
  }

  const Icon = tool.icon;
    const needsPassword = tool.id === 'pdf-lock' || tool.id === 'pdf-unlock';
    const isResize = tool.id === 'resize-image';
    const isWatermark = tool.id === 'add-watermark';
    const isChat = tool.id === 'chat-with-pdf';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
      setStatus({ status: 'idle', progress: 0, message: '' });
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
      setStatus({ status: 'idle', progress: 0, message: '' });
    }
  }, []);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    
    if (needsPassword && !password) {
      setStatus({ status: 'error', progress: 0, message: 'Please enter a password.' });
      return;
    }

    // Pass extra options to processTool if needed
    // For now, we'll just use the state variables
    // We might need to update processTool signature or use a more flexible approach
    // Let's stick to the current signature and maybe use a global-ish state or just pass what we have
    
    await processTool(tool.id, files, (progress) => {
      setStatus(progress);
    }, {
      password,
      resizePercent,
      watermarkText,
      chatMessage
    });
  };

  const resetTool = () => {
    setFiles([]);
    setPassword('');
    setChatMessage('');
    setStatus({ status: 'idle', progress: 0, message: '' });
  };

  return (
    <div className="py-12">
      <SEO 
        title={`${tool.title} - Free Online Tool`} 
        description={`${tool.description} Use Sheru's Tools for fast, secure, and free ${tool.title.toLowerCase()} services.`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/tools" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-red-600 transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Toolbox
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Tool Area */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 mb-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-red-600/10 text-red-600 rounded-2xl flex items-center justify-center">
                  <Icon size={32} />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">{tool.title}</h1>
                  <p className="text-zinc-400">{tool.description}</p>
                </div>
              </div>

              {/* Tool Interface */}
              <div className="space-y-6">
                {status.status === 'idle' && (
                  <>
                    <div 
                      onDrop={onDrop}
                      onDragOver={onDragOver}
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-zinc-800 rounded-3xl p-12 text-center bg-zinc-950/50 hover:border-red-600/50 transition-all group cursor-pointer"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        className="hidden" 
                        multiple={tool.id === 'merge-pdf' || tool.id === 'jpg-to-pdf'}
                        onChange={handleFileChange}
                        accept={tool.id.includes('pdf') ? '.pdf' : 'image/*'}
                      />
                      <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <Upload className="text-zinc-500 group-hover:text-red-600" size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Select Files to {tool.title}</h3>
                      <p className="text-zinc-500 mb-8">or drag and drop them here</p>
                      <button className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
                        Choose Files
                      </button>
                      <p className="text-[10px] text-zinc-600 mt-6 uppercase tracking-widest">Max file size: 50MB</p>
                    </div>

                    {needsPassword && (
                      <div className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6">
                        <label className="block text-sm font-bold mb-2 text-zinc-300">
                          {tool.id === 'pdf-lock' ? 'Set Password' : 'Enter Current Password'}
                        </label>
                        <input 
                          type="password" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter password..."
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-red-600 outline-none transition-colors"
                        />
                      </div>
                    )}

                    {isResize && (
                      <div className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6">
                        <label className="block text-sm font-bold mb-2 text-zinc-300">
                          Resize Percentage ({resizePercent}%)
                        </label>
                        <input 
                          type="range" 
                          min="1" 
                          max="200"
                          value={resizePercent}
                          onChange={(e) => setResizePercent(parseInt(e.target.value))}
                          className="w-full accent-red-600"
                        />
                        <div className="flex justify-between text-[10px] text-zinc-500 mt-1 uppercase tracking-widest">
                          <span>1%</span>
                          <span>100% (Original)</span>
                          <span>200%</span>
                        </div>
                      </div>
                    )}

                    {isWatermark && (
                      <div className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6">
                        <label className="block text-sm font-bold mb-2 text-zinc-300">
                          Watermark Text
                        </label>
                        <input 
                          type="text" 
                          value={watermarkText}
                          onChange={(e) => setWatermarkText(e.target.value)}
                          placeholder="Enter watermark text..."
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-red-600 outline-none transition-colors"
                        />
                      </div>
                    )}

                    {isChat && (
                      <div className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6">
                        <label className="block text-sm font-bold mb-2 text-zinc-300">
                          Ask AI about this PDF
                        </label>
                        <textarea 
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="e.g., Summarize this document or ask a specific question..."
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-red-600 outline-none transition-colors resize-none h-32"
                        />
                      </div>
                    )}

                    {files.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-white">Selected Files ({files.length})</h4>
                          <button 
                            onClick={resetTool}
                            className="text-xs text-zinc-500 hover:text-red-600 transition-colors"
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                          {files.map((file, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                              <div className="flex items-center gap-3 overflow-hidden">
                                <FileText size={18} className="text-red-600 shrink-0" />
                                <span className="text-sm text-zinc-300 truncate">{file.name}</span>
                                <span className="text-[10px] text-zinc-600 shrink-0">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                              </div>
                              <button 
                                onClick={() => removeFile(idx)}
                                className="text-zinc-600 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button 
                          onClick={handleProcess}
                          className="w-full mt-6 py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                        >
                          Process {tool.title} <Zap size={18} />
                        </button>
                      </motion.div>
                    )}
                  </>
                )}

                {status.status === 'processing' && (
                  <div className="bg-zinc-950/50 border border-zinc-800 rounded-3xl p-12 text-center">
                    <div className="w-20 h-20 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Loader2 className="animate-spin" size={40} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{status.message}</h3>
                    <div className="max-w-md mx-auto h-2 bg-zinc-900 rounded-full overflow-hidden mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${status.progress}%` }}
                        className="h-full bg-red-600"
                      />
                    </div>
                    <p className="text-zinc-500 text-sm">{status.progress}% Complete</p>
                  </div>
                )}

                {status.status === 'success' && (
                  <div className="bg-zinc-950/50 border border-zinc-800 rounded-3xl p-12 text-center">
                    <div className="w-20 h-20 bg-green-600/10 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Success!</h3>
                    <p className="text-zinc-400 mb-8">{status.message}</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a 
                        href={status.resultUrl} 
                        download={status.resultName}
                        className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-600/20"
                      >
                        Download File <Download size={20} />
                      </a>
                      <button 
                        onClick={resetTool}
                        className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-800 transition-all"
                      >
                        Process Another
                      </button>
                    </div>
                  </div>
                )}

                {status.status === 'error' && (
                  <div className="bg-zinc-950/50 border border-red-900/50 rounded-3xl p-12 text-center">
                    <div className="w-20 h-20 bg-red-600/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <AlertCircle size={40} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-red-500">Error</h3>
                    <p className="text-zinc-400 mb-8">{status.message}</p>
                    <button 
                      onClick={resetTool}
                      className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-800 transition-all"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3 text-zinc-400 text-sm">
                  <ShieldCheck size={18} className="text-red-600" />
                  Secure Processing
                </div>
                <div className="flex items-center gap-3 text-zinc-400 text-sm">
                  <Zap size={18} className="text-red-600" />
                  Instant Results
                </div>
                <div className="flex items-center gap-3 text-zinc-400 text-sm">
                  <Download size={18} className="text-red-600" />
                  No Watermarks
                </div>
              </div>
            </div>

            {/* AdSense In-Content */}
            <AdSpace type="in-content" />

            {/* Detailed SEO Content for the Tool */}
            <div className="prose prose-invert prose-red max-w-none bg-zinc-900/30 border border-zinc-800/50 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Info size={24} className="text-red-600" />
                Everything You Need to Know About {tool.title}
              </h2>
              <p>
                Our <strong>{tool.title}</strong> tool is engineered to provide the highest quality output with the least amount of effort. Whether you're a professional looking for precise control or a casual user needing a quick fix, Sheru's Tools has you covered.
              </p>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Why use our {tool.title}?</h3>
              <ul>
                <li><strong>High Fidelity:</strong> We use advanced processing engines to ensure that your files maintain their original quality and formatting.</li>
                <li><strong>Privacy Guaranteed:</strong> Your files never leave our secure environment and are deleted automatically after processing.</li>
                <li><strong>Cross-Platform:</strong> Works perfectly on Chrome, Safari, Firefox, and Edge across all devices.</li>
                <li><strong>Batch Processing:</strong> Save time by processing multiple files at once.</li>
              </ul>

              <h3 className="text-xl font-bold text-white mt-8 mb-4">How it works</h3>
              <p>
                The process is straightforward: upload your files, wait a few seconds for our servers to work their magic, and download your optimized results. We've removed all the friction so you can get back to what matters.
              </p>

              <div className="mt-12 p-6 bg-red-600/5 border border-red-600/20 rounded-2xl">
                <h4 className="text-red-600 font-bold mb-2">Pro Tip:</h4>
                <p className="text-sm text-zinc-400">
                  For the best results with {tool.title.toLowerCase()}, ensure your source files are not corrupted and are within our 50MB size limit.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-6">Related Tools</h3>
              <div className="space-y-4">
                {toolsData
                  .filter(t => t.id !== toolId)
                  .slice(0, 5)
                  .map(t => {
                    const TIcon = t.icon;
                    return (
                      <Link 
                        key={t.id} 
                        to={`/tools/${t.id}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-zinc-800 group-hover:bg-red-600/10 text-zinc-500 group-hover:text-red-600 rounded-lg flex items-center justify-center transition-colors">
                          <TIcon size={20} />
                        </div>
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{t.title}</span>
                      </Link>
                    );
                  })}
              </div>
              <Link 
                to="/tools" 
                className="block text-center mt-6 text-red-600 text-sm font-bold hover:underline"
              >
                View All Tools
              </Link>
            </div>

            <AdSpace type="sidebar" />

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">User Reviews</h3>
              <div className="space-y-4">
                <div className="border-b border-zinc-800 pb-4">
                  <div className="flex text-red-600 mb-1">★★★★★</div>
                  <p className="text-xs text-zinc-400 italic">"The fastest {tool.title.toLowerCase()} tool I've ever used. Clean UI and no ads blocking the buttons!"</p>
                  <p className="text-[10px] text-zinc-600 mt-2">— Sarah J.</p>
                </div>
                <div>
                  <div className="flex text-red-600 mb-1">★★★★★</div>
                  <p className="text-xs text-zinc-400 italic">"Finally a free tool that doesn't add watermarks. Highly recommended for professionals."</p>
                  <p className="text-[10px] text-zinc-600 mt-2">— Mark T.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
