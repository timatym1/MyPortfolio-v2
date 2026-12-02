interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'qamqor-ai') {
    return (
      <svg
        viewBox="0 0 480 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-label="Qamqor AI spatial geofence and hybrid triage schematic"
      >
        <defs>
          <pattern id="qamqor-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="480" height="260" fill="url(#qamqor-grid)" />

        {/* 120m Haversine Geofence Rings */}
        <circle
          cx="180"
          cy="132"
          r="86"
          stroke="var(--accent-lime)"
          strokeOpacity="0.28"
          strokeDasharray="4 4"
          strokeWidth="1.25"
        />
        <circle
          cx="180"
          cy="132"
          r="52"
          stroke="var(--accent-lime)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <circle cx="180" cy="132" r="7" fill="var(--accent-lime)" />

        {/* Cluster Nodes */}
        <circle cx="152" cy="108" r="4" fill="currentColor" fillOpacity="0.7" />
        <circle cx="204" cy="148" r="4" fill="currentColor" fillOpacity="0.7" />
        <line
          x1="152"
          y1="108"
          x2="180"
          y2="132"
          stroke="var(--accent-lime)"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <line
          x1="204"
          y1="148"
          x2="180"
          y2="132"
          stroke="var(--accent-lime)"
          strokeOpacity="0.6"
          strokeWidth="1"
        />

        {/* Hybrid Decision Router Nodes */}
        <rect
          x="302"
          y="46"
          width="144"
          height="38"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.24"
          fill="var(--bg-elevated)"
        />
        <text
          x="316"
          y="69"
          fill="currentColor"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Stage 1: Heuristic
        </text>

        <rect
          x="302"
          y="110"
          width="144"
          height="38"
          rx="6"
          stroke="var(--accent-lime)"
          strokeOpacity="0.7"
          fill="var(--bg-elevated)"
        />
        <text
          x="316"
          y="133"
          fill="var(--accent-text)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          0.32–0.58 → Gemini
        </text>

        <rect
          x="302"
          y="174"
          width="144"
          height="38"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.24"
          fill="var(--bg-elevated)"
        />
        <text
          x="316"
          y="197"
          fill="currentColor"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          SQLite WAL Merge
        </text>

        <path
          d="M 266 132 L 302 129 M 374 84 L 374 110 M 374 148 L 374 174"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
        <text
          x="28"
          y="234"
          fill="currentColor"
          fillOpacity="0.55"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          r = 120m Haversine · Trigram Jaccard
        </text>
      </svg>
    );
  }

  if (projectId === 'hr-specialist-bot') {
    return (
      <svg
        viewBox="0 0 480 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-label="HR Specialist Bot asynchronous Telegram matching architecture schematic"
      >
        <defs>
          <pattern id="hr-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="480" height="260" fill="url(#hr-grid)" />

        {/* AIogram Event Hub */}
        <rect
          x="34"
          y="102"
          width="120"
          height="54"
          rx="6"
          stroke="var(--accent-lime)"
          strokeOpacity="0.7"
          fill="var(--bg-elevated)"
        />
        <text
          x="50"
          y="126"
          fill="var(--accent-text)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          AIogram 3.x
        </text>
        <text
          x="50"
          y="143"
          fill="currentColor"
          fillOpacity="0.6"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          Async Handlers
        </text>

        {/* Redis FSM */}
        <rect
          x="196"
          y="42"
          width="116"
          height="46"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.26"
          fill="var(--bg-elevated)"
        />
        <text
          x="212"
          y="69"
          fill="currentColor"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Redis 7 FSM
        </text>

        {/* PostgreSQL Async */}
        <rect
          x="196"
          y="170"
          width="116"
          height="46"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.26"
          fill="var(--bg-elevated)"
        />
        <text
          x="212"
          y="197"
          fill="currentColor"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Postgres asyncpg
        </text>

        {/* Matching & Sheets */}
        <rect
          x="344"
          y="102"
          width="106"
          height="54"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.26"
          fill="var(--bg-elevated)"
        />
        <text
          x="358"
          y="126"
          fill="currentColor"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Match Engine
        </text>
        <text
          x="358"
          y="143"
          fill="currentColor"
          fillOpacity="0.6"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          Sheets + Jobs
        </text>

        <path
          d="M 154 118 L 196 68 M 154 140 L 196 190 M 312 68 L 344 118 M 312 190 L 344 140"
          stroke="var(--accent-lime)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <circle cx="154" cy="118" r="3" fill="var(--accent-lime)" />
        <circle cx="154" cy="140" r="3" fill="var(--accent-lime)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-label="MyAnimeList data scraping, IQR outlier fencing, and EDA distribution schematic"
    >
      <defs>
        <pattern id="mal-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#mal-grid)" />

      {/* Distribution Curve */}
      <path
        d="M 42 196 C 95 196, 124 88, 186 76 C 248 64, 278 164, 344 186 C 384 196, 420 196, 444 196"
        stroke="var(--accent-lime)"
        strokeWidth="2"
        fill="none"
      />

      {/* IQR Box & Fence Lines */}
      <line
        x1="138"
        y1="44"
        x2="138"
        y2="210"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeDasharray="4 4"
      />
      <line
        x1="286"
        y1="44"
        x2="286"
        y2="210"
        stroke="var(--accent-lime)"
        strokeOpacity="0.65"
        strokeDasharray="4 4"
      />
      <rect
        x="152"
        y="124"
        width="104"
        height="34"
        rx="4"
        stroke="currentColor"
        strokeOpacity="0.35"
        fill="var(--bg-elevated)"
        fillOpacity="0.85"
      />
      <line
        x1="202"
        y1="124"
        x2="202"
        y2="158"
        stroke="var(--accent-lime)"
        strokeWidth="2"
      />

      {/* Filtered Outliers */}
      <circle cx="348" cy="141" r="4" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="386" cy="141" r="4" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="418" cy="141" r="4" stroke="currentColor" strokeOpacity="0.5" />

      <text
        x="138"
        y="34"
        fill="currentColor"
        fillOpacity="0.6"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
      >
        Q1
      </text>
      <text
        x="278"
        y="34"
        fill="var(--accent-text)"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
      >
        IQR Fence
      </text>
      <text
        x="42"
        y="234"
        fill="currentColor"
        fillOpacity="0.55"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
      >
        10,000 Rows · Duration_months · Score_group
      </text>
    </svg>
  );
}
