import React from 'react';

/**
 * Custom DSA-themed low-opacity background watermark illustration for the Hero card.
 * Palette: Soft cream (#FAF8F5), muted pastel yellow (#FEF08A), soft mint (#BBF7D0),
 * light lavender (#DDD6FE), and crisp dark charcoal (#1E293B) outlines.
 */
export const DsaHeroWatermark = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Vector DSA Illustration at opacity: 0.14 */}
      <svg
        viewBox="0 0 1200 460"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ opacity: 0.14 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="dsa-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E293B" />
          </marker>
          <pattern id="dsa-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.6"
              strokeOpacity="0.22"
            />
          </pattern>
        </defs>

        {/* Subtle Blueprint Grid */}
        <rect width="1200" height="460" fill="#FAF8F5" />
        <rect width="1200" height="460" fill="url(#dsa-grid)" />

        {/* 1. BINARY SEARCH TREE (Top-Left) */}
        <g stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Tree Edges */}
          <line x1="150" y1="66" x2="92" y2="122" markerEnd="url(#dsa-arrow)" />
          <line x1="150" y1="66" x2="208" y2="122" markerEnd="url(#dsa-arrow)" />
          <line x1="92" y1="122" x2="54" y2="180" markerEnd="url(#dsa-arrow)" />
          <line x1="92" y1="122" x2="126" y2="180" markerEnd="url(#dsa-arrow)" />
          <line x1="208" y1="122" x2="176" y2="180" markerEnd="url(#dsa-arrow)" />
          <line x1="208" y1="122" x2="246" y2="180" markerEnd="url(#dsa-arrow)" />

          {/* Tree Nodes */}
          <circle cx="150" cy="66" r="20" fill="#FEF08A" />
          <circle cx="92" cy="122" r="18" fill="#BBF7D0" />
          <circle cx="208" cy="122" r="18" fill="#DDD6FE" />
          <circle cx="54" cy="180" r="15" fill="#FAF8F5" />
          <circle cx="126" cy="180" r="15" fill="#FAF8F5" />
          <circle cx="176" cy="180" r="15" fill="#BBF7D0" />
          <circle cx="246" cy="180" r="15" fill="#FEF08A" />

          {/* Node Values */}
          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700" textAnchor="middle">
            <text x="150" y="71" fontSize="13">50</text>
            <text x="92" y="127" fontSize="12">25</text>
            <text x="208" y="127" fontSize="12">75</text>
            <text x="54" y="184" fontSize="11">12</text>
            <text x="126" y="184" fontSize="11">35</text>
            <text x="176" y="184" fontSize="11">60</text>
            <text x="246" y="184" fontSize="11">90</text>
          </g>
        </g>

        {/* 2. ARRAY & MATRIX BLOCKS (Bottom-Left) */}
        <g transform="translate(40, 245)" stroke="#1E293B" strokeWidth="2.2">
          {/* 1D Indexed Array [0] [1] [2] [3] [4] */}
          <rect x="0" y="18" width="46" height="42" rx="6" fill="#FEF08A" />
          <rect x="46" y="18" width="46" height="42" rx="6" fill="#FAF8F5" />
          <rect x="92" y="18" width="46" height="42" rx="6" fill="#BBF7D0" />
          <rect x="138" y="18" width="46" height="42" rx="6" fill="#DDD6FE" />
          <rect x="184" y="18" width="46" height="42" rx="6" fill="#FAF8F5" />

          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700" textAnchor="middle">
            <text x="23" y="10" fontSize="11">[0]</text>
            <text x="69" y="10" fontSize="11">[1]</text>
            <text x="115" y="10" fontSize="11">[2]</text>
            <text x="161" y="10" fontSize="11">[3]</text>
            <text x="207" y="10" fontSize="11">[4]</text>

            <text x="23" y="44" fontSize="14">2</text>
            <text x="69" y="44" fontSize="14">7</text>
            <text x="115" y="44" fontSize="14">11</text>
            <text x="161" y="44" fontSize="14">15</text>
            <text x="207" y="44" fontSize="14">23</text>
          </g>

          {/* Two Pointers L & R arrows */}
          <path d="M 23 82 L 23 64" fill="none" markerEnd="url(#dsa-arrow)" />
          <path d="M 161 82 L 161 64" fill="none" markerEnd="url(#dsa-arrow)" />
          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11" textAnchor="middle">
            <text x="23" y="96">L</text>
            <text x="161" y="96">R</text>
          </g>

          {/* 2x3 Matrix Grid */}
          <g transform="translate(0, 114)">
            <rect x="0" y="0" width="38" height="30" rx="4" fill="#DDD6FE" />
            <rect x="42" y="0" width="38" height="30" rx="4" fill="#FAF8F5" />
            <rect x="84" y="0" width="38" height="30" rx="4" fill="#BBF7D0" />
            <rect x="0" y="34" width="38" height="30" rx="4" fill="#FAF8F5" />
            <rect x="42" y="34" width="38" height="30" rx="4" fill="#FEF08A" />
            <rect x="84" y="34" width="38" height="30" rx="4" fill="#FAF8F5" />
            <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11" textAnchor="middle">
              <text x="19" y="19">1</text>
              <text x="61" y="19">0</text>
              <text x="103" y="19">1</text>
              <text x="19" y="53">0</text>
              <text x="61" y="53">1</text>
              <text x="103" y="53">1</text>
            </g>
          </g>
        </g>

        {/* 3. CODE EDITOR WINDOW & FLOWCHART (Upper-Center) */}
        <g transform="translate(335, 36)" stroke="#1E293B" strokeWidth="2.2">
          {/* Code Editor Window */}
          <rect x="0" y="0" width="238" height="146" rx="14" fill="#FAF8F5" />
          <path d="M 0 14 Q 0 0 14 0 L 224 0 Q 238 0 238 14 L 238 30 L 0 30 Z" fill="#DDD6FE" />
          <circle cx="20" cy="15" r="4.5" fill="#FEF08A" />
          <circle cx="35" cy="15" r="4.5" fill="#BBF7D0" />
          <circle cx="50" cy="15" r="4.5" fill="#FAF8F5" />
          <text x="72" y="19" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
            binarySearch.ts
          </text>

          {/* Clean Bracket Syntax { } */}
          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600">
            <text x="16" y="54">function solve(nums) {'{'}</text>
            <text x="28" y="76">while (l &lt;= r) {'{'}</text>
            <text x="40" y="98">mid = (l + r) &gt;&gt; 1;</text>
            <text x="28" y="118">{'}'}</text>
            <text x="16" y="136">{'}'}</text>
          </g>

          {/* Flowchart below Code Editor */}
          <g transform="translate(20, 168)">
            <rect x="52" y="0" width="96" height="30" rx="15" fill="#BBF7D0" />
            <text x="100" y="19" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              init(l, r)
            </text>
            <line x1="100" y1="30" x2="100" y2="48" markerEnd="url(#dsa-arrow)" />
            {/* Decision Diamond */}
            <polygon points="100,52 152,78 100,104 48,78" fill="#FEF08A" />
            <text x="100" y="82" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              a[m] == t?
            </text>
            <line x1="152" y1="78" x2="188" y2="78" markerEnd="url(#dsa-arrow)" />
            <rect x="192" y="63" width="60" height="30" rx="8" fill="#DDD6FE" />
            <text x="222" y="82" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              return
            </text>
          </g>
        </g>

        {/* 4. STACK & QUEUE CONTAINERS WITH PUSH / POP POINTERS (Center-Bottom) */}
        <g transform="translate(290, 305)" stroke="#1E293B" strokeWidth="2.2">
          {/* Stack U-Container */}
          <path d="M 10 10 L 10 116 L 86 116 L 86 10" fill="#FAF8F5" strokeWidth="2.6" />
          <rect x="18" y="84" width="60" height="24" rx="5" fill="#DDD6FE" />
          <rect x="18" y="54" width="60" height="24" rx="5" fill="#BBF7D0" />
          <rect x="18" y="24" width="60" height="24" rx="5" fill="#FEF08A" />
          {/* Push / Pop Arrows */}
          <path d="M 34 -8 L 34 18" fill="none" markerEnd="url(#dsa-arrow)" />
          <path d="M 64 18 L 64 -8" fill="none" markerEnd="url(#dsa-arrow)" />
          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
            <text x="20" y="-12">push</text>
            <text x="74" y="-12">pop</text>
            <text x="48" y="134">STACK</text>
          </g>

          {/* Queue Container */}
          <g transform="translate(122, 34)">
            <line x1="0" y1="0" x2="156" y2="0" strokeWidth="2.6" />
            <line x1="0" y1="48" x2="156" y2="48" strokeWidth="2.6" />
            <rect x="12" y="8" width="38" height="32" rx="5" fill="#FEF08A" />
            <rect x="58" y="8" width="38" height="32" rx="5" fill="#BBF7D0" />
            <rect x="104" y="8" width="38" height="32" rx="5" fill="#DDD6FE" />
            <path d="M -26 24 L -4 24" fill="none" markerEnd="url(#dsa-arrow)" />
            <path d="M 160 24 L 184 24" fill="none" markerEnd="url(#dsa-arrow)" />
            <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              <text x="-18" y="14">in</text>
              <text x="176" y="14">out</text>
              <text x="78" y="68">QUEUE (FIFO)</text>
            </g>
          </g>
        </g>

        {/* 5. GRAPH NETWORK & BIG-O NOTATION BADGES (Center-Right) */}
        <g transform="translate(618, 38)" stroke="#1E293B" strokeWidth="2.2">
          {/* Graph Edges with Directional Arrows */}
          <line x1="54" y1="62" x2="146" y2="34" markerEnd="url(#dsa-arrow)" />
          <line x1="54" y1="62" x2="112" y2="132" markerEnd="url(#dsa-arrow)" />
          <line x1="166" y1="34" x2="220" y2="96" markerEnd="url(#dsa-arrow)" />
          <line x1="128" y1="138" x2="210" y2="108" markerEnd="url(#dsa-arrow)" />
          <path d="M 166 50 Q 170 96 132 126" fill="none" markerEnd="url(#dsa-arrow)" />

          {/* Graph Vertices */}
          <circle cx="42" cy="64" r="18" fill="#FEF08A" />
          <circle cx="162" cy="30" r="18" fill="#BBF7D0" />
          <circle cx="118" cy="140" r="18" fill="#DDD6FE" />
          <circle cx="228" cy="104" r="18" fill="#FAF8F5" />

          <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="12" textAnchor="middle">
            <text x="42" y="69">A</text>
            <text x="162" y="35">B</text>
            <text x="118" y="145">C</text>
            <text x="228" y="109">D</text>
          </g>

          {/* Subtle Big-O Notation Badges */}
          <g transform="translate(8, 184)">
            <rect x="0" y="0" width="64" height="28" rx="14" fill="#BBF7D0" />
            <rect x="74" y="0" width="84" height="28" rx="14" fill="#FEF08A" />
            <rect x="168" y="0" width="64" height="28" rx="14" fill="#DDD6FE" />
            <g fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11" textAnchor="middle">
              <text x="32" y="18">O(1)</text>
              <text x="116" y="18">O(log n)</text>
              <text x="200" y="18">O(n)</text>
            </g>
          </g>
        </g>

        {/* 6. SORTING ALGORITHM BAR CHART IN ASCENDING ORDER (Center-Right Bottom) */}
        <g transform="translate(626, 286)" stroke="#1E293B" strokeWidth="2.2">
          <rect x="0" y="0" width="230" height="142" rx="14" fill="#FAF8F5" />
          <line x1="18" y1="118" x2="212" y2="118" />
          {/* Ascending Sorted Bars */}
          <rect x="24" y="98" width="18" height="20" rx="3" fill="#DDD6FE" />
          <rect x="48" y="86" width="18" height="32" rx="3" fill="#BBF7D0" />
          <rect x="72" y="74" width="18" height="44" rx="3" fill="#FEF08A" />
          <rect x="96" y="62" width="18" height="56" rx="3" fill="#DDD6FE" />
          <rect x="120" y="50" width="18" height="68" rx="3" fill="#BBF7D0" />
          <rect x="144" y="38" width="18" height="80" rx="3" fill="#FEF08A" />
          <rect x="168" y="26" width="18" height="92" rx="3" fill="#DDD6FE" />
          <rect x="192" y="16" width="18" height="102" rx="3" fill="#BBF7D0" />
          <text x="115" y="134" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" textAnchor="middle">
            SORTING: ASCENDING
          </text>
        </g>

        {/* 7. DEVELOPER / MENTOR FIGURE ANALYZING AN ALGORITHM BOARD (Right Side) */}
        <g transform="translate(888, 38)" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Algorithm Whiteboard */}
          <rect x="64" y="10" width="212" height="190" rx="14" fill="#FAF8F5" />
          <rect x="78" y="24" width="184" height="22" rx="6" fill="#FEF08A" />
          <text x="170" y="39" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="800" textAnchor="middle">
            ALGORITHM BOARD
          </text>

          {/* Mini Tree & DP Table on Board */}
          <line x1="126" y1="74" x2="100" y2="108" />
          <line x1="126" y1="74" x2="152" y2="108" />
          <circle cx="126" cy="74" r="12" fill="#BBF7D0" />
          <circle cx="100" cy="108" r="10" fill="#DDD6FE" />
          <circle cx="152" cy="108" r="10" fill="#FEF08A" />

          <rect x="182" y="64" width="66" height="48" rx="6" fill="#DDD6FE" />
          <line x1="182" y1="88" x2="248" y2="88" />
          <line x1="215" y1="64" x2="215" y2="112" />

          {/* Board Equation / Complexity Note */}
          <rect x="86" y="138" width="168" height="42" rx="8" fill="#BBF7D0" />
          <text x="170" y="163" fill="#1E293B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" textAnchor="middle">
            dp[i] = min(...)
          </text>

          {/* Developer / Mentor Silhouette Figure */}
          <g transform="translate(0, 128)">
            {/* Head & Hair */}
            <circle cx="42" cy="36" r="22" fill="#FAF8F5" />
            <path d="M 22 30 Q 26 8 48 12 Q 66 15 62 34 Q 50 22 22 30 Z" fill="#1E293B" />
            {/* Glasses */}
            <rect x="30" y="33" width="11" height="8" rx="2" fill="#FEF08A" strokeWidth="1.8" />
            <rect x="45" y="33" width="11" height="8" rx="2" fill="#FEF08A" strokeWidth="1.8" />
            <line x1="41" y1="37" x2="45" y2="37" strokeWidth="1.8" />
            {/* Torso / Hoodie */}
            <path d="M 10 112 Q 12 66 42 64 Q 72 66 74 112 L 74 198 L 10 198 Z" fill="#DDD6FE" />
            {/* Collar & Lanyard / Pocket */}
            <path d="M 30 66 L 42 84 L 54 66" fill="#FAF8F5" />
            {/* Pointing Arm toward Algorithm Board */}
            <path d="M 62 82 L 104 38" fill="none" strokeWidth="7" stroke="#BBF7D0" />
            <path d="M 62 82 L 104 38" fill="none" strokeWidth="2.4" stroke="#1E293B" />
            <circle cx="106" cy="36" r="5" fill="#FEF08A" />
            {/* Laptop / Notebook in Other Hand */}
            <rect x="-4" y="128" width="44" height="30" rx="5" fill="#FEF08A" />
            <line x1="6" y1="140" x2="30" y2="140" strokeWidth="1.8" />
            <line x1="6" y1="148" x2="24" y2="148" strokeWidth="1.8" />
          </g>
        </g>
      </svg>

      {/* Soft Cream Fade Overlay for 100% Text & Button Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/55 via-[#FAF8F5]/25 to-transparent dark:from-[#1C1D22]/60 dark:via-[#1C1D22]/30 dark:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/35 via-transparent to-[#FAF8F5]/20 dark:from-[#1C1D22]/40 dark:via-transparent dark:to-[#1C1D22]/20" />
    </div>
  );
};
