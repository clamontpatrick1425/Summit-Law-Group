
import React, { useState, useRef } from 'react';
import { Mic, PhoneOff, Loader2 } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { CHATBOT_SYSTEM_PROMPT } from '../constants';

interface VoiceAssistantProps {
  className?: string;
}

// --- Manual Base64 Helpers for Raw PCM Stream ---
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ className }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected'>('idle');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const streamRef = useRef<MediaStream | null>(null);

  const stopAllAudio = () => {
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const disconnect = () => {
    stopAllAudio();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }
    setStatus('idle');
    setIsSpeaking(false);
  };

  const connectToSarah = async () => {
    if (status !== 'idle') return;
    
    setStatus('connecting');
    
    try {
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const outputNode = outputCtx.createGain();
      outputNode.connect(outputCtx.destination);
      
      if (inputCtx.state === 'suspended') await inputCtx.resume();
      if (outputCtx.state === 'suspended') await outputCtx.resume();
      
      inputAudioContextRef.current = inputCtx;
      outputAudioContextRef.current = outputCtx;
      outputNodeRef.current = outputNode;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus('connected');
            
            // To make the model start the conversation immediately:
            // 1. Send a very short silent "ping" to notify the model the stream is live.
            // 2. Rely on the System Instruction "GREET THE USER IMMEDIATELY".
            const pingBuffer = new Int16Array(100).fill(0);
            const pingBase64 = encode(new Uint8Array(pingBuffer.buffer));
            
            sessionPromise.then(session => {
              session.sendRealtimeInput({
                media: { data: pingBase64, mimeType: 'audio/pcm;rate=16000' }
              });
            });

            // Start actual mic streaming
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBase64 = encode(new Uint8Array(int16.buffer));
              
              sessionPromise.then((session) => {
                session.sendRealtimeInput({
                  media: { data: pcmBase64, mimeType: 'audio/pcm;rate=16000' }
                });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Extract audio data directly using provided property path
            const base64EncodedAudioString = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            
            if (base64EncodedAudioString) {
              setIsSpeaking(true);
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              
              const audioBuffer = await decodeAudioData(
                decode(base64EncodedAudioString),
                outputCtx,
                24000,
                1
              );

              const source = outputCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputNode);
              
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) {
                  setIsSpeaking(false);
                }
              });

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current = nextStartTimeRef.current + audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            const interrupted = message.serverContent?.interrupted;
            if (interrupted) {
              stopAllAudio();
              setIsSpeaking(false);
            }
          },
          onerror: (e) => {
            console.error("Voice Assistant Connection Error:", e);
            disconnect();
          },
          onclose: () => {
            disconnect();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          // Explicit command for immediate greeting
          systemInstruction: CHATBOT_SYSTEM_PROMPT + "\n\nCRITICAL: GREET THE USER IMMEDIATELY UPON CONNECTION. Do not wait for them to speak first. Start with: 'Hello, I'm Sarah from Summit Law Group. How can I assist you today?'",
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
        }
      });

    } catch (err) {
      console.error("Failed to connect Voice Assistant:", err);
      disconnect();
    }
  };

  const buttonClass = className || "fixed bottom-6 right-6 z-50 bg-accent text-primary w-20 h-20 rounded-full shadow-xl flex items-center justify-center hover:bg-yellow-400 transition-all duration-300 border-4 border-white/20";

  return (
    <button
      onClick={status === 'connected' ? disconnect : connectToSarah}
      disabled={status === 'connecting'}
      className={`${buttonClass} ${status === 'connecting' ? 'cursor-wait animate-pulse' : 'cursor-pointer'}`}
      aria-label={status === 'connected' ? "End call with Sarah" : "Call Sarah"}
    >
      {status === 'connecting' ? (
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      ) : status === 'connected' ? (
        <div className="relative flex items-center justify-center w-full h-full">
          <span className={`absolute inset-0 rounded-full bg-accent/30 ${isSpeaking ? 'animate-ping' : 'animate-pulse'}`}></span>
          <PhoneOff className="w-8 h-8 relative z-10 text-white" />
        </div>
      ) : (
        <div className="flex flex-col items-center">
           <Mic className={`w-10 h-10 ${className ? 'text-current' : 'text-primary'}`} />
        </div>
      )}
    </button>
  );
};

export default VoiceAssistant;
