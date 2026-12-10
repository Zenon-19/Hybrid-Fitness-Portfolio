import { ArrowUpRight, Check, Copy, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { PageId } from '../data/coachData';

type TrackKey = 'recomposition' | 'martial_arts' | 'trekking' | 'competitive';
type LevelKey = 'beginner' | 'intermediate' | 'athlete';
type FormatKey = 'Offline — Safdarjung Enclave, New Delhi' | 'Online Coaching' | 'Hybrid';

interface RadarProfile {
  strength: number;
  striking: number;
  endurance: number;
  mobility: number;
  nutrition: number;
}

interface TrackPreset {
  id: TrackKey;
  label: string;
  serviceMatch: string;
  summary: string;
  radar: RadarProfile;
  allocation: {
    strength: number;
    conditioning: number;
    skillMobility: number;
    recoveryNutrition: number;
  };
  sampleSchedule: { day: string; focus: string }[];
  nutritionAnchor: string;
  roadmap: {
    phase1: string;
    phase2: string;
    phase3: string;
  };
}

const LEVEL_MODIFIERS: { id: LevelKey; label: string; intensityTag: string; boost: number }[] = [
  { id: 'beginner', label: 'Beginner', intensityTag: 'Mechanics & Consistency', boost: -8 },
  { id: 'intermediate', label: 'Intermediate', intensityTag: 'Progressive Overload', boost: 0 },
  { id: 'athlete', label: 'Competitive', intensityTag: 'Peak Output & Precision', boost: 8 },
];

const TRACK_PRESETS: TrackPreset[] = [
  {
    id: 'recomposition',
    label: 'Strength & Body Recomposition',
    serviceMatch: 'Personal Coaching',
    summary:
      'Balanced progressive resistance work paired with steady aerobic conditioning and practical daily nutrition habits.',
    radar: { strength: 90, striking: 42, endurance: 72, mobility: 78, nutrition: 94 },
    allocation: {
      strength: 45,
      conditioning: 25,
      skillMobility: 15,
      recoveryNutrition: 15,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Lower-Body Compound Strength + Core Brace' },
      { day: 'Session B', focus: 'Upper-Body Push/Pull + Mobility Flow' },
      { day: 'Session C', focus: 'Full-Body Hybrid Circuit + Aerobic Capacity' },
      { day: 'Session D', focus: 'Athletic Conditioning + Loaded Carry Work' },
      { day: 'Session E', focus: 'Posterior Chain + Active Joint Restoration' },
    ],
    nutritionAnchor:
      'Protein-anchored everyday home meals with sustainable calorie balance—zero crash dieting.',
    roadmap: {
      phase1: 'Weeks 1–4: Movement screen, lifting mechanics & daily protein/step baseline.',
      phase2: 'Weeks 5–8: Progressive load increments & hybrid conditioning intervals.',
      phase3: 'Weeks 9–12: Recomposition consolidation & long-term autonomous habits.',
    },
  },
  {
    id: 'martial_arts',
    label: 'Martial Arts & Self-Defence',
    serviceMatch: 'Personal Coaching',
    summary:
      'Kukkiwon-rooted kicking precision, crisp punching mechanics, footwork balance, and practical self-defence readiness.',
    radar: { strength: 68, striking: 96, endurance: 80, mobility: 92, nutrition: 74 },
    allocation: {
      strength: 25,
      conditioning: 25,
      skillMobility: 38,
      recoveryNutrition: 12,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Stance Footwork, Guard & Straight Punch Mechanics' },
      { day: 'Session B', focus: 'Hip Mobility + Front, Roundhouse & Side Kick Control' },
      { day: 'Session C', focus: 'Rotational Power + Situational Self-Defence Drills' },
      { day: 'Session D', focus: 'Reactive Interval Pad Work & Anaerobic Engine' },
      { day: 'Session E', focus: 'Reflex Combinations + Joint Decompression' },
    ],
    nutritionAnchor:
      'Hydration and steady carbohydrate fueling timed around technical mat sessions.',
    roadmap: {
      phase1: 'Weeks 1–4: Guard structure, hip opening & clean kick-punch biomechanics.',
      phase2: 'Weeks 5–8: Speed combinations, range control & self-defence reaction drills.',
      phase3: 'Weeks 9–12: High-output round conditioning & tactical poise under fatigue.',
    },
  },
  {
    id: 'trekking',
    label: 'Trekking & High-Altitude Prep',
    serviceMatch: 'Trekking Preparation',
    summary:
      'Step-up resilience, eccentric knee durability, weighted pack endurance, and steady Zone-2 aerobic work modeled on EBC (5,364m).',
    radar: { strength: 76, striking: 35, endurance: 98, mobility: 84, nutrition: 86 },
    allocation: {
      strength: 32,
      conditioning: 40,
      skillMobility: 16,
      recoveryNutrition: 12,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Single-Leg Strength & Eccentric Descent Control' },
      { day: 'Session B', focus: 'Zone-2 Incline Endurance & Nasal Pacing' },
      { day: 'Session C', focus: 'Weighted Step-Ups, Calf Resilience & Posture' },
      { day: 'Session D', focus: 'Long Loaded Walk Simulation + Hip Opening' },
      { day: 'Session E', focus: 'Upper Back Strap Tolerance & Ankle Stability' },
    ],
    nutritionAnchor:
      'Electrolyte cadence, iron-conscious recovery meals, and steady trail energy habits.',
    roadmap: {
      phase1: 'Weeks 1–4: Ankle/knee tendon prep & steady Zone-2 aerobic foundation.',
      phase2: 'Weeks 5–8: Weighted daypack step-ups & multi-hour ascent stamina.',
      phase3: 'Weeks 9–12: Back-to-back summit endurance simulation & departure taper.',
    },
  },
  {
    id: 'competitive',
    label: 'Competitive Athletic Prep',
    serviceMatch: 'Competitive Preparation',
    summary:
      'High-output speed, explosive force production, repeat-bout conditioning, and disciplined tapering built from competition experience.',
    radar: { strength: 88, striking: 86, endurance: 90, mobility: 88, nutrition: 88 },
    allocation: {
      strength: 36,
      conditioning: 32,
      skillMobility: 22,
      recoveryNutrition: 10,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Maximal Force & Explosive Triple-Extension Power' },
      { day: 'Session B', focus: 'Sport-Specific Agility & Reactive Speed Mechanics' },
      { day: 'Session C', focus: 'High-Intensity Alactic/Lactic Interval Tolerance' },
      { day: 'Session D', focus: 'Technical Precision Under Accumulated Fatigue' },
      { day: 'Session E', focus: 'Neuromuscular Deload & Mobility Preservation' },
    ],
    nutritionAnchor:
      'Periodized fueling aligned with training load and weight-class management discipline.',
    roadmap: {
      phase1: 'Weeks 1–4: Structural force balance, joint durability & work capacity.',
      phase2: 'Weeks 5–8: Rate of force development & sport-specific energy systems.',
      phase3: 'Weeks 9–12: Sharpening speed, tactical pacing & pre-competition taper.',
    },
  },
];

const RADAR_AXES: { key: keyof RadarProfile; label: string }[] = [
  { key: 'strength', label: 'Strength' },
  { key: 'striking', label: 'Striking' },
  { key: 'endurance', label: 'Endurance' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'nutrition', label: 'Nutrition' },
];

function computeRadarPoints(radar: RadarProfile, boost: number, radius = 78, cx = 120, cy = 115) {
  return RADAR_AXES.map((axis, idx) => {
    const val = Math.max(25, Math.min(100, radar[axis.key] + boost)) / 100;
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / RADAR_AXES.length;
    const r = radius * val;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      labelX: cx + (radius + 24) * Math.cos(angle),
      labelY: cy + (radius + 20) * Math.sin(angle),
      axisLabel: axis.label,
      pct: Math.round(val * 100),
    };
  });
}

interface TrainingBlueprintLabProps {
  onApplyBlueprint: (page: PageId, prefillService: string, prefillNote?: string) => void;
}

export default function TrainingBlueprintLab({ onApplyBlueprint }: TrainingBlueprintLabProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>('recomposition');
  const [level, setLevel] = useState<LevelKey>('intermediate');
  const [daysPerWeek, setDaysPerWeek] = useState<3 | 4 | 5>(4);
  const [format, setFormat] = useState<FormatKey>('Offline — Safdarjung Enclave, New Delhi');
  const [copied, setCopied] = useState(false);

  const preset = useMemo(
    () => TRACK_PRESETS.find((p) => p.id === selectedTrack) ?? TRACK_PRESETS[0],
    [selectedTrack]
  );

  const levelInfo = useMemo(
    () => LEVEL_MODIFIERS.find((l) => l.id === level) ?? LEVEL_MODIFIERS[1],
    [level]
  );

  const radarVertices = useMemo(
    () => computeRadarPoints(preset.radar, levelInfo.boost),
    [preset.radar, levelInfo.boost]
  );

  const polygonPoints = radarVertices.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
  const visibleSchedule = preset.sampleSchedule.slice(0, daysPerWeek);

  const allocationBars = [
    { label: 'Strength', pct: preset.allocation.strength, color: '#111312' },
    { label: 'Conditioning', pct: preset.allocation.conditioning, color: '#2D4A22' },
    { label: 'Skill & Mobility', pct: preset.allocation.skillMobility, color: '#7D8B77' },
    { label: 'Nutrition & Recovery', pct: preset.allocation.recoveryNutrition, color: '#C8F31D' },
  ];

  const diagnosticSummaryText = `Hybrid Split: ${preset.label} (${levelInfo.label}) · ${daysPerWeek} Days/Wk · ${format}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(
        `${diagnosticSummaryText}\n${visibleSchedule.map((s) => `- ${s.day}: ${s.focus}`).join('\n')}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  const handleBookBlueprint = () => {
    onApplyBlueprint('contact', preset.serviceMatch, diagnosticSummaryText);
  };

  return (
    <div className="border border-black/15 bg-[#F6F7F4] p-6 text-[#111312] sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#111312]" aria-hidden="true" />
            <span>Interactive Coaching Architecture &amp; Diagnostic</span>
          </div>
          <h3 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#111312] sm:text-4xl">
            Build Your Sample Hybrid Split
          </h3>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#525C4F] sm:text-sm">
          Dial in your primary goal, experience tier, and weekly cadence to inspect the live
          5-pillar balance radar, weekly session flow, and 12-week progression path.
        </p>
      </div>

      {/* Controls + Radar Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
              01. Primary Objective
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {TRACK_PRESETS.map((track) => {
                const active = track.id === selectedTrack;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track.id)}
                    className={`flex items-center justify-between border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#111312] bg-[#111312] text-white'
                        : 'border-black/15 bg-white text-[#111312] hover:border-black/50'
                    }`}
                  >
                    <span>{track.label}</span>
                    {active && <span className="font-mono text-[10px] text-[#C8F31D]">ACTIVE</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
              02. Current Experience Tier
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {LEVEL_MODIFIERS.map((mod) => {
                const active = mod.id === level;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setLevel(mod.id)}
                    className={`border px-2.5 py-2.5 text-center text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#111312] bg-[#2D4A22] text-white'
                        : 'border-black/15 bg-white text-[#111312] hover:border-black/45'
                    }`}
                  >
                    {mod.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                03. Weekly Session Cadence
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {([3, 4, 5] as const).map((days) => {
                  const active = daysPerWeek === days;
                  return (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setDaysPerWeek(days)}
                      className={`border py-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        active
                          ? 'border-[#111312] bg-[#C8F31D] text-[#111312]'
                          : 'border-black/15 bg-white text-[#111312] hover:border-black/45'
                      }`}
                    >
                      {days} Days / Wk
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                04. Coaching Format
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(
                  [
                    ['Offline — Safdarjung Enclave, New Delhi', 'New Delhi'],
                    ['Online Coaching', 'Online'],
                    ['Hybrid', 'Hybrid'],
                  ] as const
                ).map(([val, short]) => {
                  const active = format === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFormat(val)}
                      className={`border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#111312] bg-[#111312] text-white'
                          : 'border-black/15 bg-white text-[#111312] hover:border-black/45'
                      }`}
                    >
                      {short}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Output Ledger + Animated 5-Axis Radar */}
        <div className="flex flex-col justify-between border border-black/15 bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#525C4F] uppercase">
                  {levelInfo.label} Tier · {daysPerWeek} Days/Wk · {levelInfo.intensityTag}
                </p>
                <h4 className="font-editorial mt-0.5 text-2xl font-semibold text-[#111312]">
                  {preset.label}
                </h4>
              </div>
              <span className="font-mono bg-[#111312] px-2.5 py-1 text-[10px] text-[#C8F31D] uppercase">
                {format === 'Offline — Safdarjung Enclave, New Delhi'
                  ? 'Safdarjung Enclave'
                  : format}
              </span>
            </div>

            {/* Interactive SVG Performance Radar + Summary Split */}
            <div className="mt-5 grid grid-cols-1 items-center gap-6 border-b border-black/10 pb-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <svg
                  viewBox="0 0 240 230"
                  aria-label="Hybrid capability allocation radar chart"
                  className="mx-auto h-52 w-full max-w-[235px]"
                >
                  {[0.33, 0.66, 1].map((scale) => {
                    const ringPts = RADAR_AXES.map((_, idx) => {
                      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / RADAR_AXES.length;
                      return `${(120 + 78 * scale * Math.cos(angle)).toFixed(1)},${(
                        115 +
                        78 * scale * Math.sin(angle)
                      ).toFixed(1)}`;
                    }).join(' ');
                    return (
                      <polygon
                        key={scale}
                        points={ringPts}
                        fill="none"
                        stroke="rgba(17,19,18,0.1)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {RADAR_AXES.map((_, idx) => {
                    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / RADAR_AXES.length;
                    return (
                      <line
                        key={idx}
                        x1="120"
                        y1="115"
                        x2={120 + 78 * Math.cos(angle)}
                        y2={115 + 78 * Math.sin(angle)}
                        stroke="rgba(17,19,18,0.1)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  <motion.polygon
                    animate={{ points: polygonPoints }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    fill="rgba(200, 243, 29, 0.42)"
                    stroke="#111312"
                    strokeWidth="2"
                  />

                  {radarVertices.map((pt) => (
                    <g key={pt.axisLabel}>
                      <motion.circle
                        animate={{ cx: pt.x, cy: pt.y }}
                        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                        r="3.5"
                        fill="#111312"
                        stroke="#C8F31D"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.labelX}
                        y={pt.labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-[#525C4F] font-mono text-[8.5px] font-semibold uppercase"
                      >
                        {pt.axisLabel}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="space-y-4 md:col-span-7">
                <p className="text-sm leading-relaxed text-[#2A2F28]">{preset.summary}</p>

                <div>
                  <div className="flex h-3 w-full overflow-hidden border border-black/15">
                    {allocationBars.map((bar) => (
                      <div
                        key={bar.label}
                        style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                        title={`${bar.label}: ${bar.pct}%`}
                        className="h-full transition-all duration-300"
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {allocationBars.map((bar) => (
                      <div key={bar.label} className="flex items-center gap-1.5 text-xs">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: bar.color }}
                          className="inline-block h-2.5 w-2.5 border border-black/20"
                        />
                        <span className="text-[#525C4F]">{bar.label}</span>
                        <span className="font-mono font-semibold text-[#111312] tabular-nums">
                          {bar.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Session Rhythm Table */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedTrack}-${daysPerWeek}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-5 divide-y divide-black/10 border-b border-black/10"
              >
                {visibleSchedule.map((row) => (
                  <div
                    key={row.day}
                    className="flex flex-col justify-between gap-1 py-2.5 text-xs sm:flex-row sm:items-center"
                  >
                    <span className="font-mono font-semibold text-[#2D4A22] uppercase">
                      {row.day}
                    </span>
                    <span className="font-medium text-[#111312]">{row.focus}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* 12-Week Periodization Ribbon */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[preset.roadmap.phase1, preset.roadmap.phase2, preset.roadmap.phase3].map(
                (phaseText) => (
                  <div
                    key={phaseText}
                    className="border border-black/10 bg-[#F6F7F4] p-3 text-[11px] leading-relaxed text-[#2A2F28]"
                  >
                    {phaseText}
                  </div>
                )
              )}
            </div>

            <p className="mt-4 text-xs text-[#525C4F]">
              <strong className="font-semibold text-[#111312]">Nutrition Anchor:</strong>{' '}
              {preset.nutritionAnchor}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
            <button
              type="button"
              onClick={() => void handleCopySummary()}
              className="inline-flex items-center gap-1.5 border border-black/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#111312] transition-colors hover:border-black"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2D4A22]" aria-hidden="true" />
                  Split Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Split Summary
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleBookBlueprint}
              className="inline-flex items-center gap-2 bg-[#C8F31D] px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:bg-[#b5df14]"
            >
              Book Consultation With This Split
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
