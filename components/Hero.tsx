
import React, { useState } from 'react';
import { ArrowRight, Video, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import VoiceAssistant from './VoiceAssistant';
import ConsultationModal from './ConsultationModal';

const Hero: React.FC = () => {
  // Use a reliable Pexels video (1080p) for the default state to avoid playback errors
  const [videoSrc, setVideoSrc] = useState<string>("https://videos.pexels.com/video-files/7578552/7578552-hd_1920_1080_30fps.mp4");
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleGenerateVideo = async () => {
    try {
      // Check if API Key is selected for Veo usage
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }

      setIsGenerating(true);
      setLoadingStatus("Initializing AI video generation...");

      // Initialize GenAI with the environment API Key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      // Start video generation
      setLoadingStatus("Creating video with Veo... (this takes a moment)");
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Cinematic, photorealistic video of a modern law firm office scene with lawyers discussing documents, professional atmosphere, warm lighting, and a city skyline background.',
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      // Poll for completion
      setLoadingStatus("Processing video...");
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      // Get the result
      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (videoUri) {
        setLoadingStatus("Downloading video...");
        // Fetch the video bytes securely
        const response = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
        if (!response.ok) throw new Error("Failed to download video content");
        
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      } else {
        alert("Video generation completed but no URI was returned.");
      }

    } catch (error) {
      console.error("Video generation failed:", error);
      alert("Failed to generate video. Please ensure you have a valid paid API key selected.");
      // Reset key selection if entity not found (likely invalid key for this model)
      if (error instanceof Error && error.message.includes("Requested entity was not found")) {
          await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsGenerating(false);
      setLoadingStatus("");
    }
  };

  return (
    <>
      <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden group bg-slate-900">
        {/* Video Background */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <video
            key={videoSrc} // Force reload when src changes
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-50"
            poster="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000"
            onError={() => console.warn("Video playback warning: could not load video source.")}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Gradient Overlay - Adjusted transparency for better video visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
        </div>

        {/* AI Video Generator Control (Visible on hover or when generating) */}
        <div className={`absolute top-24 right-4 z-30 transition-opacity duration-300 ${isGenerating ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <button
            onClick={handleGenerateVideo}
            disabled={isGenerating}
            className="bg-black/50 hover:bg-black/70 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full flex items-center gap-2 border border-white/20 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin text-accent" />
                {loadingStatus}
              </>
            ) : (
              <>
                <Video className="w-3 h-3 text-accent" />
                Generate AI Banner Video
              </>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left pt-12">
          
          {/* Voice Assistant - Centered Above Title */}
          <div className="flex justify-center mb-8 w-full">
              <div className="flex flex-col items-center gap-3">
                  <VoiceAssistant className="relative w-48 h-48 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-accent hover:text-primary flex items-center justify-center transition-all shadow-lg group shrink-0" />
                  <span className="text-xs text-accent font-bold tracking-widest uppercase pl-2 animate-pulse">Talk to Sarah</span>
              </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg text-center">
            Trusted Legal Counsel <br />
            <span className="text-accent">For Complex Matters</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl font-light drop-shadow-md text-center mx-auto">
            Providing aggressive representation and strategic guidance for over 20 years. 
            When your future is at stake, experience matters.
          </p>
          
          {/* Centered CTA Button */}
          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            <button
              onClick={() => setIsConsultationOpen(true)}
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-sm text-primary bg-accent hover:bg-yellow-500 transition-all shadow-lg min-w-[240px]"
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap gap-8 text-gray-300 text-sm font-medium tracking-wider uppercase justify-center">
              <div className="flex items-center gap-2 drop-shadow-md">
                  <div className="h-1 w-8 bg-accent"></div>
                  20+ Years Experience
              </div>
              <div className="flex items-center gap-2 drop-shadow-md">
                  <div className="h-1 w-8 bg-accent"></div>
                  Rated 4.9/5 by Clients
              </div>
              <div className="flex items-center gap-2 drop-shadow-md">
                  <div className="h-1 w-8 bg-accent"></div>
                  Serving The Greater Kansas City Area
              </div>
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </>
  );
};

export default Hero;
