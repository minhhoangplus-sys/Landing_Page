"use client";

import { Headphones, Mic, Play, Square, Volume2, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WAVE_BARS = [35, 62, 48, 88, 70, 95, 56, 82, 44, 90, 66, 78, 52, 86, 40, 68];

export default function AudioSection() {
  const [aiNoiseCancel, setAiNoiseCancel] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);
  const clickIntervalRef = useRef<number | null>(null);

  const stopDemo = () => {
    if (clickIntervalRef.current !== null) {
      window.clearInterval(clickIntervalRef.current);
      clickIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      noiseGainRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => stopDemo();
  }, []);

  // Dynamically adjust background noise level when user toggles AI Noise Cancel ON/OFF mid-demo
  useEffect(() => {
    if (noiseGainRef.current && audioCtxRef.current) {
      const targetGain = aiNoiseCancel ? 0.002 : 0.095;
      noiseGainRef.current.gain.setTargetAtTime(
        targetGain,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [aiNoiseCancel]);

  const togglePlayDemo = () => {
    if (isPlaying) {
      stopDemo();
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // 1. Clean team-comms vocal synth (warm dual-tone cadence)
      const voiceOsc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      voiceOsc.type = "triangle";
      voiceOsc.frequency.value = 210;
      voiceGain.gain.value = 0.06;
      voiceOsc.connect(voiceGain).connect(ctx.destination);
      voiceOsc.start();

      // 2. Background fan + keyboard static noise channel (filtered out when AI Noise Cancel = ON)
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.value = 1100;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = aiNoiseCancel ? 0.002 : 0.095;
      noiseGainRef.current = noiseGain;

      noiseSource.connect(bandpass).connect(noiseGain).connect(ctx.destination);
      noiseSource.start();

      // Gentle voice pitch cadence so it sounds alive
      const notes = [210, 235, 198, 248, 220];
      let step = 0;
      clickIntervalRef.current = window.setInterval(() => {
        if (!audioCtxRef.current) return;
        step = (step + 1) % notes.length;
        voiceOsc.frequency.setTargetAtTime(
          notes[step],
          audioCtxRef.current.currentTime,
          0.06
        );
      }, 420);

      setIsPlaying(true);
    } catch {
      setIsPlaying(true);
    }
  };

  return (
    <section
      id="audio"
      className="rog-grid-bg relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              04 // AUDIO · DOLBY ATMOS &amp; TWO-WAY AI COMMS
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Pinpoint Every Footstep.{" "}
              <span className="text-[#FF004C]">Cut Out the Chaos.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Studio-grade spatial audio when gaming without a headset, plus hardware-accelerated
              Two-Way AI Noise Cancelation for crystal-clear Discord and tournament voice comms.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "Dual Smart Amp Dolby Atmos",
              "Hi-Res Audio Certified",
              "Two-Way AI Mic Noise Cancel",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/10 bg-[#181B22] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-200"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Main Interactive Audio Demo + 3 Proof Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive AI Noise Cancel Demo Card */}
          <div className="rounded-2xl border border-white/15 bg-[#14171D] p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
                <Waves className="h-4 w-4 text-[#FF004C]" />
                INTERACTIVE AI NOISE CANCEL DEMO
              </div>
              <span
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                  aiNoiseCancel
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/40"
                    : "bg-[#FF004C]/15 text-[#FF5C8A] border border-[#FF004C]/40"
                }`}
              >
                {aiNoiseCancel ? "AI FILTER ACTIVE (-96% NOISE)" : "RAW MIC (KEYBOARD + FAN NOISE)"}
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Press <strong className="text-white">Listen Live</strong> and toggle Two-Way AI
              Noise Cancelation between <strong className="text-white">OFF</strong> and{" "}
              <strong className="text-white">ON</strong> to hear ambient fan hum and keyboard
              chatter vanish while vocal clarity stays locked in.
            </p>

            {/* Radiating Sound-Wave Visualizer */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0D11] p-6">
              <div className="flex h-28 items-end justify-center gap-2">
                {WAVE_BARS.map((height, idx) => {
                  const isNoiseSpike = idx % 3 === 0;
                  const computedHeight = aiNoiseCancel
                    ? isNoiseSpike
                      ? Math.round(height * 0.25)
                      : Math.round(height * 0.72)
                    : height;

                  return (
                    <div
                      key={idx}
                      className={`w-2.5 rounded-full transition-all duration-300 ${
                        isPlaying ? "animate-sound-bar" : ""
                      } ${
                        aiNoiseCancel
                          ? "bg-gradient-to-t from-emerald-500 to-sky-400"
                          : isNoiseSpike
                            ? "bg-gradient-to-t from-[#FF004C] to-amber-400"
                            : "bg-gradient-to-t from-[#FF004C] to-[#ff6b96]"
                      }`}
                      style={{
                        height: `${computedHeight}%`,
                        animationDelay: `${idx * 65}ms`,
                      }}
                    />
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-400">
                <span>
                  OUTGOING MIC:{" "}
                  <strong className="text-white">
                    {aiNoiseCancel ? "Crystal Voice Only" : "Voice + Mechanical Keys + Fan"}
                  </strong>
                </span>
                <span>CPU LOAD: &lt;1% (AI-OFFLOADED)</span>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={togglePlayDemo}
                className="rog-clip-sm inline-flex items-center gap-2 bg-[#FF004C] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#ff1f62]"
              >
                {isPlaying ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    Stop Audio Demo
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Listen Live
                  </>
                )}
              </button>

              <div className="inline-flex rounded-xl border border-white/10 bg-[#0F1115] p-1">
                <button
                  type="button"
                  onClick={() => setAiNoiseCancel(false)}
                  className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                    !aiNoiseCancel
                      ? "bg-[#FF004C] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  AI Cancel: OFF
                </button>
                <button
                  type="button"
                  onClick={() => setAiNoiseCancel(true)}
                  className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                    aiNoiseCancel
                      ? "bg-emerald-500 text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  AI Cancel: ON
                </button>
              </div>
            </div>
          </div>

          {/* Right 3 Audio Proof Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Volume2 className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Dual Smart Amp Speakers &amp; Dolby Atmos
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Dual Smart Amplifier speakers paired with{" "}
                <strong className="text-white">Dolby Atmos®</strong> create an expansive virtual
                surround soundstage—delivering louder, distortion-free bass and directional
                footstep cues even without wearing headphones.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Headphones className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Hi-Res Audio Headphone Output
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                <strong className="text-white">Hi-Res Audio certified</strong> 3.5mm combo jack
                reproduces lossless 24-bit/192kHz studio detail, driving competitive IEMs and
                high-impedance audiophile gaming headsets cleanly.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Mic className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Two-Way AI Noise Cancelation
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Built-in array microphones plus{" "}
                <strong className="text-white">Two-Way AI Noise Cancelation</strong> strip away
                mechanical keyboard clicks, desk fans, and background chatter from both your
                microphone and incoming teammate voice streams.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
