
import React, { useState, useEffect } from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, ArrowRight, RefreshCcw, ExternalLink, Activity, ShieldCheck, Scale } from 'lucide-react';
import ArticleModal from './ArticleModal';
import { BlogPost } from '../types';
import { fetchRealTimeLegalInsights, RealTimeInsight } from '../services/aiStub';
import RevealOnScroll from './RevealOnScroll';

const Resources: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [liveInsights, setLiveInsights] = useState<RealTimeInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const loadLiveInsights = async () => {
    setIsLoading(true);
    try {
      const insights = await fetchRealTimeLegalInsights();
      if (insights.length > 0) {
        setLiveInsights(insights);
        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      }
    } catch (err) {
      console.error("Live insights fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLiveInsights();
    // Auto-refresh every 10 minutes while active
    const interval = setInterval(loadLiveInsights, 600000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="resources" className="py-24 bg-background dark:bg-slate-900 transition-colors duration-300 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
             <div>
                <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Legal Intelligence</h2>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary dark:text-white">Foundational Practice Guides</h3>
             </div>
             <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-2 rounded-sm shadow-sm border border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-2 px-3 border-r border-gray-100 dark:border-slate-700 mr-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 whitespace-nowrap">MO/KS Practice Feed</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 font-medium tabular-nums hidden sm:inline">
                    {lastUpdated ? `Sync: ${lastUpdated}` : 'Syncing...'}
                  </span>
                  <button 
                    onClick={loadLiveInsights}
                    disabled={isLoading}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors text-accent disabled:opacity-50"
                    title="Force Live Update"
                  >
                    <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
             </div>
        </div>

        {/* Foundational Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white dark:bg-slate-800 p-8 shadow-sm hover:shadow-xl transition-all border-t-4 border-transparent hover:border-accent group flex flex-col h-full relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent/5 rounded-full flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <Scale size={24} className="text-accent/20" />
              </div>
              <div className="flex items-center text-gray-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Calendar className="w-3 h-3 mr-2 text-accent" />
                Updated {post.date}
              </div>
              <h4 
                onClick={() => setSelectedPost(post)}
                className="text-xl font-bold text-primary dark:text-white mb-3 hover:text-accent cursor-pointer transition-colors font-serif"
              >
                {post.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm leading-relaxed line-clamp-3">
                {post.summary}
              </p>
              <div className="mt-auto">
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="text-primary dark:text-accent font-bold text-xs uppercase tracking-[0.2em] hover:opacity-70 flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Read The Guide <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Real-time Insights Section */}
        <RevealOnScroll>
          <div className="bg-slate-900 dark:bg-black rounded-sm p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/5">
             <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Activity size={200} className="text-white" />
             </div>
             
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                            <ShieldCheck className="text-accent w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-accent font-bold tracking-[0.3em] uppercase text-[10px] mb-1">Live Practice Intelligence</h4>
                            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">MO/KS Regulatory & Court Updates</h3>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  {isLoading ? (
                    Array(3).fill(0).map((_, i) => (
                      <div key={i} className="animate-pulse space-y-4 p-6 border border-white/5 bg-white/5">
                        <div className="h-4 bg-white/10 rounded w-3/4"></div>
                        <div className="h-2 bg-white/10 rounded w-full"></div>
                        <div className="h-2 bg-white/10 rounded w-full"></div>
                        <div className="h-2 bg-white/10 rounded w-1/2"></div>
                      </div>
                    ))
                  ) : liveInsights.length > 0 ? (
                    liveInsights.map((insight, idx) => (
                      <div key={idx} className="group flex flex-col h-full p-6 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300">
                        <div className="flex items-center gap-2 mb-4">
                           <span className="bg-accent/20 text-accent text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                             {insight.category}
                           </span>
                        </div>
                        <h5 className="text-white font-bold text-lg leading-snug mb-4 group-hover:text-accent transition-colors font-serif">
                          {insight.title}
                        </h5>
                        <p className="text-xs text-gray-400 leading-relaxed font-light mb-6 flex-grow">
                          {insight.snippet}
                        </p>
                        <div className="flex flex-col gap-3 pt-6 border-t border-white/5">
                          <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Grounding Citations:</p>
                          <div className="flex flex-wrap gap-3">
                            {insight.sources.map((source, sIdx) => (
                              <a 
                                key={sIdx}
                                href={source.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[10px] font-bold text-gray-400 hover:text-accent transition-colors truncate max-w-[140px]"
                              >
                                <ExternalLink className="w-3 h-3 flex-shrink-0" />
                                {source.title}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 text-center py-12 border border-dashed border-white/10">
                      <RefreshCcw className="w-8 h-8 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-500 font-serif italic text-sm">Synchronizing with legal databases. Please refresh if feed remains empty.</p>
                      <button onClick={loadLiveInsights} className="mt-4 text-accent text-xs font-bold uppercase tracking-widest hover:underline">Retry Connection</button>
                    </div>
                  )}
                </div>
             </div>
          </div>
        </RevealOnScroll>
      </div>

      <ArticleModal 
        post={selectedPost} 
        isOpen={!!selectedPost} 
        onClose={() => setSelectedPost(null)} 
      />
    </section>
  );
};

export default Resources;
