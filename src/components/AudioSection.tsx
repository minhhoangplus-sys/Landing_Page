import { Headphones, Mic, Volume2 } from "lucide-react";

const AUDIO_PILLARS = [
  {
    Icon: Volume2,
    tag: "SPATIAL SOUNDSTAGE",
    title: "Dual Smart Amp Speakers & Dolby Atmos",
    description:
      "Dual Smart Amplifier speakers paired with Dolby Atmos® create an expansive virtual surround soundstage—delivering louder, distortion-free bass and directional footstep cues even without wearing headphones.",
    highlight: "Smart Amp · Virtual 5.1.2 Dolby Atmos",
  },
  {
    Icon: Headphones,
    tag: "LOSSLESS HEADSET OUTPUT",
    title: "Hi-Res Audio Certified DAC",
    description:
      "A Hi-Res Audio certified 3.5mm combo jack reproduces studio-grade 24-bit/192kHz detail, cleanly driving competitive IEMs and high-impedance audiophile gaming headsets with zero static.",
    highlight: "24-Bit / 192kHz · Studio Headset Ready",
  },
  {
    Icon: Mic,
    tag: "CRYSTAL-CLEAR VOICE COMMS",
    title: "Two-Way AI Noise Cancelation",
    description:
      "Built-in array microphones plus hardware-accelerated Two-Way AI Noise Cancelation strip away mechanical keyboard clicks, desk fans, and background chatter from both your outgoing mic and incoming team chat.",
    highlight: "Filters Both Incoming & Outgoing Audio",
  },
];

export default function AudioSection() {
  return (
    <section
      id="audio"
      className="rog-grid-bg relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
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

        {/* 3-Column Audio Proof Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AUDIO_PILLARS.map(({ Icon, tag, title, description, highlight }) => (
            <article
              key={title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181B22] p-6 transition hover:border-[#FF004C]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF004C]">
                    {tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0F1115]">
                    <Icon className="h-5 w-5 text-[#FF004C]" />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold uppercase text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-3.5 font-mono text-[11px] font-semibold text-zinc-400">
                {highlight}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
