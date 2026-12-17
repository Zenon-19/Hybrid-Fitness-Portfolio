import { ArrowUpRight, Check, Copy, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { PageId } from '../data/coachData';

type TrackKey = 'hybrid' | 'recomposition' | 'martial_arts' | 'trekking' | 'competitive';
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
    id: 'hybrid',
    label: 'Hybrid Training & HYROX Engine',
    serviceMatch: '1-on-1 Hybrid Performance Coaching',
    summary:
      'Barbell compounds, heavy sled pushes/pulls, erg conditioning, and compromised running intervals balanced for total hybrid athletic output.',
    radar: { strength: 92, striking: 74, endurance: 90, mobility: 84, nutrition: 92 },
    allocation: {
      strength: 38,
      conditioning: 36,
      skillMobility: 14,
      recoveryNutrition: 12,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Lower Compound Strength + Sled Push/Pull Power' },
      { day: 'Session B', focus: 'Threshold Running + SkiErg / Row Compromised Brick' },
      { day: 'Session C', focus: 'Upper Strength + Farmers Carry & Wall Ball Stamina' },
      { day: 'Session D', focus: 'Zone-2 Aerobic Base Run or Low-Impact Bike Flush' },
      { day: 'Session E', focus: 'Full-Body HYROX Simulation & Hip Mobility Flow' },
    ],
    nutritionAnchor:
      'Targeted carbohydrate timing around high-output hybrid bricks with steady daily protein anchors.',
    roadmap: {
      phase1: 'Weeks 1–4: Lifting mechanics, erg pacing efficiency & Zone-2 running base.',
      phase2: 'Weeks 5–8: Compromised 1 km transitions after sleds, lunges & loaded carries.',
      phase3: 'Weeks 9–12: Race-pace HYROX simulations, taper recovery & fueling rehearsal.',
    },
  },
  {
    id: 'recomposition',
    label: 'Strength & Body Recomposition',
    serviceMatch: '1-on-1 Hybrid Performance Coaching',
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
    serviceMatch: 'Martial Arts & Competitive Conditioning',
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
    serviceMatch: 'High-Altitude Trekking Preparation',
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
    label: 'Running, Cycling & Endurance Base',
    serviceMatch: 'Running, Cycling & Endurance Base',
    summary:
      'Threshold intervals, aerobic engine mileage, cadence durability, and disciplined tapering built for multi-sport racing.',
    radar: { strength: 84, striking: 40, endurance: 96, mobility: 86, nutrition: 90 },
    allocation: {
      strength: 30,
      conditioning: 42,
      skillMobility: 16,
      recoveryNutrition: 12,
    },
    sampleSchedule: [
      { day: 'Session A', focus: 'Zone-2 Aerobic Base Run / Bike Cadence' },
      { day: 'Session B', focus: 'Single-Leg Tendon Strength + Core Stability' },
      { day: 'Session C', focus: 'Lactate Threshold Intervals & Breath Control' },
      { day: 'Session D', focus: 'Endurance Brick / Long Aerobic Volume' },
      { day: 'Session E', focus: 'Swim Mechanics & Neuromuscular Recovery' },
    ],
    nutritionAnchor:
      'Periodized fueling aligned with training load and glycogen restoration discipline.',
    roadmap: {
      phase1: 'Weeks 1–4: Aerobic ceiling, structural joint prep & cadence mechanics.',
      phase2: 'Weeks 5–8: Threshold build, brick transitions & elevation tolerance.',
      phase3: 'Weeks 9–12: Sharpening pace, fueling rehearsal & race-week taper.',
    },
  },
];

const RADAR_AXES: { key: keyof RadarProfile; label: string }[] = [
  { key: 'strength', label: 'Strength' },
  { key: 'striking', label: 'Power' },
  { key: 'endurance', label: 'Endurance' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'nutrition', label: 'Fueling' },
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
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>('hybrid');
  const [level, setLevel] = useState<LevelKey>('intermediate');
  const [daysPerWeek, setDaysPerWeek] = useState<3 | 4 | 5>(4);
  const [format, setFormat] = useState<FormatKey>('Offline — Safdarjung Enclave, New Delhi');
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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
    { label: 'Strength', pct: preset.allocation.strength, color: '#090A0A' },
    { label: 'Conditioning', pct: preset.allocation.conditioning, color: '#4B4E4B' },
    { label: 'Skill & Mobility', pct: preset.allocation.skillMobility, color: '#A4A49C' },
    { label: 'Fueling & Recovery', pct: preset.allocation.recoveryNutrition, color: '#C5F36A' },
  ];

  const diagnosticSummaryText = `Training Split: ${preset.label} (${levelInfo.label}) · ${daysPerWeek} Days/Wk · ${format}`;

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

  return (
    <div className="border border-black/15 bg-[#F5F5F0] p-6 text-[#090A0A] sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-black/12 pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#090A0A]" aria-hidden="true" />
            <span>Interactive Coaching Architecture</span>
          </div>
          <h3 className="font-display-athletic mt-2 text-4xl leading-none text-[#090A0A] uppercase sm:text-5xl">
            Configure Your Weekly Split
          </h3>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#4B4E4B] sm:text-sm">
          Dial in your primary goal, experience tier, and weekly cadence to preview the 5-pillar
          balance radar, session flow, and 12-week progression structure.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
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
                        ? 'border-[#090A0A] bg-[#090A0A] text-[#F5F5F0]'
                        : 'border-black/15 bg-[#EDEBE5] text-[#090A0A] hover:border-black'
                    }`}
                  >
                    <span>{track.label}</span>
                    {active && <span className="text-[10px] font-bold text-[#C5F36A]">ACTIVE</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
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
                        ? 'border-[#090A0A] bg-[#090A0A] text-[#C5F36A]'
                        : 'border-black/15 bg-[#EDEBE5] text-[#090A0A] hover:border-black'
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
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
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
                      className={`border py-2.5 text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'border-[#090A0A] bg-[#C5F36A] text-[#090A0A]'
                          : 'border-black/15 bg-[#EDEBE5] text-[#090A0A] hover:border-black'
                      }`}
                    >
                      {days} Days / Wk
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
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
                          ? 'border-[#090A0A] bg-[#090A0A] text-[#F5F5F0]'
                          : 'border-black/15 bg-[#EDEBE5] text-[#090A0A] hover:border-black'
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

        <div className="flex flex-col justify-between border border-black/15 bg-[#EDEBE5] p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/12 pb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                  {levelInfo.label} Tier · {daysPerWeek} Days/Wk · {levelInfo.intensityTag}
                </p>
                <h4 className="font-display-athletic mt-1 text-3xl text-[#090A0A] uppercase">
                  {preset.label}
                </h4>
              </div>
              <span className="bg-[#090A0A] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#C5F36A] uppercase">
                {format === 'Offline — Safdarjung Enclave, New Delhi' ? 'Safdarjung Enclave' : format}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-6 border-b border-black/12 pb-6 md:grid-cols-12">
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
                        stroke="rgba(9,10,10,0.14)"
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
                        stroke="rgba(9,10,10,0.14)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  <motion.polygon
                    animate={{ points: polygonPoints }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 220, damping: 24 }
                    }
                    fill="rgba(197, 243, 106, 0.48)"
                    stroke="#090A0A"
                    strokeWidth="2"
                  />

                  {radarVertices.map((pt) => (
                    <g key={pt.axisLabel}>
                      <motion.circle
                        animate={{ cx: pt.x, cy: pt.y }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 220, damping: 24 }
                        }
                        r="3.5"
                        fill="#090A0A"
                        stroke="#C5F36A"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.labelX}
                        y={pt.labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-[#4B4E4B] text-[9px] font-bold uppercase"
                      >
                        {pt.axisLabel}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="space-y-4 md:col-span-7">
                <p className="text-sm leading-relaxed text-[#171919]">{preset.summary}</p>

                <div>
                  <div className="flex h-3 w-full overflow-hidden border border-black/20">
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
                          className="inline-block h-2.5 w-2.5 border border-black/25"
                        />
                        <span className="text-[#4B4E4B]">{bar.label}</span>
                        <span className="font-bold text-[#090A0A] tabular-nums">{bar.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedTrack}-${daysPerWeek}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-5 divide-y divide-black/10 border-b border-black/10"
              >
                {visibleSchedule.map((row) => (
                  <div
                    key={row.day}
                    className="flex flex-col justify-between gap-1 py-2.5 text-xs sm:flex-row sm:items-center"
                  >
                    <span className="font-bold tracking-wider text-[#090A0A] uppercase">
                      {row.day}
                    </span>
                    <span className="font-medium text-[#4B4E4B]">{row.focus}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[preset.roadmap.phase1, preset.roadmap.phase2, preset.roadmap.phase3].map(
                (phaseText) => (
                  <div
                    key={phaseText}
                    className="border border-black/12 bg-[#F5F5F0] p-3 text-[11px] leading-relaxed text-[#171919]"
                  >
                    {phaseText}
                  </div>
                )
              )}
            </div>

            <p className="mt-4 text-xs text-[#4B4E4B]">
              <strong className="font-semibold text-[#090A0A]">Nutrition Anchor:</strong>{' '}
              {preset.nutritionAnchor}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/12 pt-5">
            <button
              type="button"
              onClick={() => void handleCopySummary()}
              className="inline-flex items-center gap-1.5 border border-black/20 bg-[#F5F5F0] px-4 py-2.5 text-xs font-semibold text-[#090A0A] transition-colors hover:border-black"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#090A0A]" aria-hidden="true" />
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
              onClick={() => onApplyBlueprint('contact', preset.serviceMatch, diagnosticSummaryText)}
              className="inline-flex items-center gap-2 bg-[#090A0A] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
            >
              Enquire With This Split
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
