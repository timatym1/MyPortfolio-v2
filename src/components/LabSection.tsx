import { useMemo, useState } from 'react';
import { LAB_SCENARIOS } from '../data/portfolio';

type ExperimentTab = 'triage' | 'iqr';

// Reference campus issue used by Qamqor AI deduplication simulator
const EXISTING_ISSUE = {
  title: 'Streetlight near main library north steps is dark',
  description: 'Two lamps are off along the north library entrance stairs at night.',
  lat: 43.2223,
  lng: 76.8514,
};

const KEYWORD_RULES: Record<string, string[]> = {
  Lighting: ['lamp', 'light', 'dark', 'bulb', 'streetlamp', ' фонар', 'свет', 'темно'],
  Sanitation: ['trash', 'garbage', 'bin', 'waste', 'container', 'bottles', 'litter', 'мусор', 'урн'],
  Infrastructure: ['stairs', 'steps', 'pavement', 'bench', 'door', 'asphalt', 'tile', 'плитк', 'ступен'],
  'Public Safety': ['hazard', 'slippery', 'ice', 'wire', 'spark', 'danger', 'опасн', 'скользк'],
};

function haversineMeters(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function trigrams(text: string): Set<string> {
  const clean = text.toLowerCase().replace(/[^a-z0-9а-яё\s]/gi, ' ').replace(/\s+/g, ' ').trim();
  const padded = `  ${clean}  `;
  const set = new Set<string>();
  for (let i = 0; i <= padded.length - 3; i++) {
    set.add(padded.slice(i, i + 3));
  }
  return set;
}

function jaccardSimilarity(a: string, b: string): number {
  const sa = trigrams(a);
  const sb = trigrams(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let intersection = 0;
  sa.forEach((gram) => {
    if (sb.has(gram)) intersection++;
  });
  const union = sa.size + sb.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

// Representative skewed distribution modeled after MAL catalog popularity (in thousands)
const SAMPLE_POPULARITY_K = [
  12, 18, 24, 31, 38, 44, 52, 61, 68, 75, 84, 96, 108, 119, 134, 152, 178, 210, 265, 340, 480, 720, 1040,
];

function percentile(sorted: number[], p: number): number {
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

export function LabSection() {
  const [activeTab, setActiveTab] = useState<ExperimentTab>('triage');

  // Experiment 1 state
  const [title, setTitle] = useState(LAB_SCENARIOS[0].title);
  const [description, setDescription] = useState(LAB_SCENARIOS[0].description);
  const [lat, setLat] = useState(LAB_SCENARIOS[0].lat);
  const [lng, setLng] = useState(LAB_SCENARIOS[0].lng);

  // Experiment 2 state
  const [iqrMultiplier, setIqrMultiplier] = useState(1.5);

  const triageResult = useMemo(() => {
    const combined = `${title} ${description}`.toLowerCase();
    let bestCategory = 'Ambiguous (Needs LLM)';
    let bestHits = 0;

    for (const [category, words] of Object.entries(KEYWORD_RULES)) {
      const hits = words.reduce((acc, w) => (combined.includes(w.trim()) ? acc + 1 : acc), 0);
      if (hits > bestHits) {
        bestHits = hits;
        bestCategory = category;
      }
    }

    const distanceM = Math.round(
      haversineMeters(lat, lng, EXISTING_ISSUE.lat, EXISTING_ISSUE.lng)
    );
    const similarity = jaccardSimilarity(
      `${title} ${description}`,
      `${EXISTING_ISSUE.title} ${EXISTING_ISSUE.description}`
    );

    const withinGeofence = distanceM <= 120;
    let routeDecision = 'Create new issue (deterministic fast path)';
    let escalationNeeded = false;

    if (bestHits === 0) {
      routeDecision = 'Escalate to Gemini (@google/genai) for semantic classification';
      escalationNeeded = true;
    } else if (withinGeofence && similarity >= 0.58) {
      routeDecision = 'High-confidence spatial & text match — suggest merge without LLM';
    } else if (withinGeofence && similarity >= 0.24) {
      routeDecision = 'Borderline overlap inside 120m radius — escalate to Gemini verification';
      escalationNeeded = true;
    }

    return {
      bestCategory,
      bestHits,
      distanceM,
      withinGeofence,
      similarity,
      routeDecision,
      escalationNeeded,
    };
  }, [title, description, lat, lng]);

  const iqrStats = useMemo(() => {
    const sorted = [...SAMPLE_POPULARITY_K].sort((a, b) => a - b);
    const q1 = percentile(sorted, 0.25);
    const median = percentile(sorted, 0.5);
    const q3 = percentile(sorted, 0.75);
    const iqr = q3 - q1;
    const upperFence = q3 + iqrMultiplier * iqr;
    const retained = sorted.filter((v) => v <= upperFence);
    const outliers = sorted.filter((v) => v > upperFence);
    return {
      sorted,
      q1,
      median,
      q3,
      iqr,
      upperFence,
      retainedCount: retained.length,
      outlierCount: outliers.length,
      maxVal: sorted[sorted.length - 1],
    };
  }, [iqrMultiplier]);

  return (
    <section
      id="lab"
      className="reveal-section border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header & Experiment Switcher */}
        <div
          className="flex flex-col gap-6 border-b pb-8 md:flex-row md:items-end md:justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p className="mb-2 text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
              04. Experimental Lab
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Interactive engineering sandboxes
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Live browser prototypes derived directly from the heuristic triage, geofencing, and statistical filtering logic in my repositories.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select lab experiment"
            className="flex items-center gap-1 rounded-lg border p-1 self-start md:self-auto"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'triage'}
              onClick={() => setActiveTab('triage')}
              className="rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: activeTab === 'triage' ? 'var(--bg-elevated)' : 'transparent',
                color: activeTab === 'triage' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              Hybrid Triage Router
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'iqr'}
              onClick={() => setActiveTab('iqr')}
              className="rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: activeTab === 'iqr' ? 'var(--bg-elevated)' : 'transparent',
                color: activeTab === 'iqr' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              IQR Outlier Fence
            </button>
          </div>
        </div>

        {/* Experiment 01: Hybrid Triage & Geofence Deduplication */}
        {activeTab === 'triage' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div
              className="lg:col-span-7 rounded-xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Incoming Issue Payload
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LAB_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => {
                        setTitle(sc.title);
                        setDescription(sc.description);
                        setLat(sc.lat);
                        setLng(sc.lng);
                      }}
                      className="rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="lab-title"
                    className="block text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Report Title
                  </label>
                  <input
                    id="lab-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-[var(--accent-lime)]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="lab-desc"
                    className="block text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Description
                  </label>
                  <textarea
                    id="lab-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1.5 w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-[var(--accent-lime)]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lab-lat"
                      className="block text-xs font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Latitude
                    </label>
                    <input
                      id="lab-lat"
                      type="number"
                      step="0.0001"
                      value={lat}
                      onChange={(e) => setLat(Number(e.target.value) || 0)}
                      className="font-mono-code mt-1.5 w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-[var(--accent-lime)]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lab-lng"
                      className="block text-xs font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Longitude
                    </label>
                    <input
                      id="lab-lng"
                      type="number"
                      step="0.0001"
                      value={lng}
                      onChange={(e) => setLng(Number(e.target.value) || 0)}
                      className="font-mono-code mt-1.5 w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-[var(--accent-lime)]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Pipeline Output Panel */}
            <div
              className="lg:col-span-5 rounded-xl border p-6 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
                  Live Pipeline Trace (Qamqor AI Pattern)
                </p>

                <dl
                  className="mt-5 divide-y border-y text-sm"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between py-3.5">
                    <dt style={{ color: 'var(--text-secondary)' }}>Stage 1 Heuristic</dt>
                    <dd className="font-mono-code font-medium" style={{ color: 'var(--text-primary)' }}>
                      {triageResult.bestCategory}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between py-3.5">
                    <dt style={{ color: 'var(--text-secondary)' }}>Haversine Distance</dt>
                    <dd className="font-mono-code font-medium" style={{ color: 'var(--text-primary)' }}>
                      {triageResult.distanceM} m ({triageResult.withinGeofence ? 'Inside 120m' : 'Outside 120m'})
                    </dd>
                  </div>

                  <div className="flex items-center justify-between py-3.5">
                    <dt style={{ color: 'var(--text-secondary)' }}>Trigram Similarity</dt>
                    <dd className="font-mono-code font-medium" style={{ color: 'var(--text-primary)' }}>
                      {triageResult.similarity.toFixed(2)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    Router Decision
                  </p>
                  <p
                    className="mt-1.5 text-sm font-medium leading-relaxed"
                    style={{
                      color: triageResult.escalationNeeded
                        ? 'var(--accent-text)'
                        : 'var(--text-primary)',
                    }}
                  >
                    {triageResult.routeDecision}
                  </p>
                </div>
              </div>

              <p
                className="mt-6 border-t pt-4 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                Reference cluster pin: &ldquo;{EXISTING_ISSUE.title}&rdquo; at{' '}
                <span className="font-mono-code">
                  {EXISTING_ISSUE.lat}, {EXISTING_ISSUE.lng}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Experiment 02: IQR Outlier & Distribution Explorer */}
        {activeTab === 'iqr' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div
              className="lg:col-span-8 rounded-xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    IQR Upper Fence Sensitivity
                  </p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Adjust the multiplier k in Q3 + k · IQR to inspect how extreme popularity skew is filtered before EDA.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <label
                    htmlFor="iqr-slider"
                    className="font-mono-code text-xs"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    k = {iqrMultiplier.toFixed(1)}
                  </label>
                  <input
                    id="iqr-slider"
                    type="range"
                    min="1.0"
                    max="2.5"
                    step="0.1"
                    value={iqrMultiplier}
                    onChange={(e) => setIqrMultiplier(parseFloat(e.target.value))}
                    className="w-32 accent-[#a3e635]"
                  />
                </div>
              </div>

              {/* Interactive SVG Scatter & Fence Plot */}
              <div className="mt-6 overflow-hidden rounded-lg border p-4" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                <svg
                  viewBox="0 0 640 180"
                  className="h-44 w-full"
                  role="img"
                  aria-label="IQR outlier filtering visualization across sample distribution"
                >
                  {/* Baseline axis */}
                  <line
                    x1="28"
                    y1="138"
                    x2="612"
                    y2="138"
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                  />

                  {/* Q1 - Q3 IQR Band */}
                  {(() => {
                    const scale = (v: number) => 28 + (v / iqrStats.maxVal) * 572;
                    const xQ1 = scale(iqrStats.q1);
                    const xMed = scale(iqrStats.median);
                    const xQ3 = scale(iqrStats.q3);
                    const xFence = Math.min(612, scale(iqrStats.upperFence));

                    return (
                      <>
                        <rect
                          x={xQ1}
                          y={56}
                          width={Math.max(4, xQ3 - xQ1)}
                          height={46}
                          fill="var(--accent-lime)"
                          fillOpacity="0.16"
                          stroke="var(--accent-lime)"
                          strokeOpacity="0.55"
                        />
                        <line
                          x1={xMed}
                          y1={56}
                          x2={xMed}
                          y2={102}
                          stroke="var(--accent-lime)"
                          strokeWidth="2"
                        />
                        <line
                          x1={xFence}
                          y1={28}
                          x2={xFence}
                          y2={146}
                          stroke="var(--accent-lime)"
                          strokeDasharray="4 4"
                          strokeWidth="1.5"
                        />
                        <text
                          x={Math.min(540, xFence + 6)}
                          y={38}
                          fill="var(--accent-text)"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          Fence: {Math.round(iqrStats.upperFence)}k
                        </text>

                        {iqrStats.sorted.map((val, idx) => {
                          const cx = scale(val);
                          const isOutlier = val > iqrStats.upperFence;
                          const cy = 79 + ((idx % 3) - 1) * 10;
                          return (
                            <circle
                              key={idx}
                              cx={cx}
                              cy={cy}
                              r={isOutlier ? 4.5 : 3.5}
                              fill={isOutlier ? 'transparent' : 'var(--accent-lime)'}
                              stroke={isOutlier ? 'currentColor' : 'none'}
                              strokeOpacity={isOutlier ? 0.55 : 1}
                              strokeWidth="1.5"
                            />
                          );
                        })}
                      </>
                    );
                  })()}

                  <text
                    x="28"
                    y="164"
                    fill="currentColor"
                    fillOpacity="0.55"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    0k
                  </text>
                  <text
                    x="575"
                    y="164"
                    fill="currentColor"
                    fillOpacity="0.55"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {iqrStats.maxVal}k
                  </text>
                </svg>
              </div>
            </div>

            {/* Computed Quartile Metrics */}
            <div
              className="lg:col-span-4 rounded-xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
                Quartile Summary
              </p>

              <dl
                className="mt-4 divide-y border-y text-sm"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex justify-between py-3">
                  <dt style={{ color: 'var(--text-secondary)' }}>Q1 (25th)</dt>
                  <dd className="font-mono-code" style={{ color: 'var(--text-primary)' }}>
                    {iqrStats.q1.toFixed(1)}k
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt style={{ color: 'var(--text-secondary)' }}>Median (50th)</dt>
                  <dd className="font-mono-code" style={{ color: 'var(--text-primary)' }}>
                    {iqrStats.median.toFixed(1)}k
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt style={{ color: 'var(--text-secondary)' }}>Q3 (75th)</dt>
                  <dd className="font-mono-code" style={{ color: 'var(--text-primary)' }}>
                    {iqrStats.q3.toFixed(1)}k
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt style={{ color: 'var(--text-secondary)' }}>Upper Fence</dt>
                  <dd className="font-mono-code font-medium" style={{ color: 'var(--accent-text)' }}>
                    {iqrStats.upperFence.toFixed(1)}k
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt style={{ color: 'var(--text-secondary)' }}>Retained / Flagged</dt>
                  <dd className="font-mono-code" style={{ color: 'var(--text-primary)' }}>
                    {iqrStats.retainedCount} / {iqrStats.outlierCount} outliers
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
