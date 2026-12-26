"use client";

/* Phase 3.3 — Elevated Contemporary Editorial Illustration System for Mercant.
   Principles:
   - Lineless bold colour blocking + selective fine ink linework (1.5–2.2px)
   - Restrained tactile paper-grain texture on major editorial slabs
   - Sculpted Bézier silhouettes & asymmetric handcrafted proportions
   - Every object separated into named [data-layer] groups for independent
     GSAP ScrollTrigger choreography (20+ independently animated layers). */

export function BrandSymbol({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      width="32"
      height="32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#15151D" />
      <path
        d="M9.5 24.5V13.2L18 19.8L26.5 13.2V24.5"
        stroke="#FAF5EA"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="11.2" r="2.8" fill="#FFD84D" />
    </svg>
  );
}

/* Shared SVG grain defs rendered once inside HeroCommerceArt */
function EditorialDefs() {
  return (
    <defs>
      <filter id="mercant-grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.06 0" in="noise" result="faint" />
        <feComposite in="faint" in2="SourceGraphic" operator="in" />
      </filter>
      <linearGradient id="bag-shade" x1="0" y1="0" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#FAF5EA" />
        <stop offset="100%" stopColor="#EDE2CC" />
      </linearGradient>
      <linearGradient id="parcel-shade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF7A5E" />
        <stop offset="100%" stopColor="#EE5A3C" />
      </linearGradient>
      <linearGradient id="emerald-shade" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#6CE6A2" />
        <stop offset="100%" stopColor="#43C982" />
      </linearGradient>
    </defs>
  );
}

export function HeroCommerceArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1160 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial illustration of an architectural shopping bag, wrapped parcel, ceramic vessel, receipt scroll, hang tag, and brass spending dial held by stylized illustrated hands."
    >
      <EditorialDefs />

      {/* Background sweeping curve */}
      <g data-layer="hero-arc">
        <path
          d="M110 340C220 190 380 128 580 128C780 128 940 190 1050 340"
          stroke="#15151D"
          strokeWidth="1.8"
          strokeDasharray="3 12"
          opacity="0.26"
        />
        <ellipse cx="222" cy="186" rx="54" ry="20" fill="#FFD84D" opacity="0.82" transform="rotate(-18 222 186)" />
        <ellipse cx="944" cy="176" rx="48" ry="18" fill="#FF6E52" opacity="0.86" transform="rotate(14 944 176)" />
      </g>

      {/* Left hand + sculpted perforated receipt scroll */}
      <g data-layer="hero-left">
        {/* Receipt scroll */}
        <g transform="translate(136 122) rotate(-14 70 80)">
          <path
            d="M8 10L116 10L128 164L112 154L96 164L80 154L64 164L48 154L32 164L16 154L0 164L8 10Z"
            fill="#15151D"
            opacity="0.09"
          />
          <path
            d="M2 0H116L124 156L108 146L92 156L76 146L60 156L44 146L28 156L12 146L-4 156L2 0Z"
            fill="#FFFFFF"
          />
          <rect x="18" y="20" width="44" height="7" rx="3.5" fill="#FF6E52" />
          <path d="M18 42H98M18 56H86M18 70H72M18 92H98" stroke="#15151D" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          {/* Micro barcode strip */}
          <path
            d="M18 112V130M24 112V130M28 112V130M36 112V130M40 112V130M48 112V130M54 112V130M60 112V130M68 112V130M74 112V130M82 112V130M90 112V130"
            stroke="#15151D"
            strokeWidth="2"
            opacity="0.48"
          />
        </g>

        {/* Sculpted forearm sleeve */}
        <path
          d="M52 444C82 374 128 312 174 282C196 268 228 272 246 292L178 444H52Z"
          fill="#FF6E52"
        />
        <path
          d="M160 294C186 276 220 278 240 296L222 332L144 316L160 294Z"
          fill="#E8573B"
        />
        {/* Hand — warm terracotta-cream editorial silhouette */}
        <path
          d="M174 284C198 250 242 238 274 254C290 262 294 280 282 294C270 308 246 310 226 306L242 318C258 330 258 348 244 360C228 372 200 366 176 346L154 324L174 284Z"
          fill="#FAF5EA"
        />
        <path d="M236 284L274 290M224 306L258 314M206 330L234 338" stroke="#15151D" strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Center hero bag — layered architectural objects inside */}
      <g data-layer="hero-bag-contents">
        {/* Coral wrapped parcel */}
        <g transform="translate(426 42) rotate(-9 76 64)">
          <rect x="0" y="0" width="152" height="128" rx="18" fill="url(#parcel-shade)" />
          <rect x="64" y="0" width="24" height="128" fill="#FFD84D" />
          <path d="M64 12C48 -14 26 2 52 16M88 12C104 -14 126 2 100 16" fill="#FFD84D" />
        </g>

        {/* Emerald minimal ceramic vessel / box */}
        <g transform="translate(596 46) rotate(9 64 68)">
          <rect x="0" y="0" width="128" height="136" rx="22" fill="url(#emerald-shade)" />
          <path d="M0 34H128" stroke="#15151D" strokeWidth="2" opacity="0.16" />
          <circle cx="64" cy="78" r="26" fill="#FAF5EA" opacity="0.92" />
          <path d="M53 78L61 86L76 69" stroke="#15151D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      <g data-layer="hero-bag">
        {/* Grounded soft cast shadow */}
        <path d="M402 154H762L794 446H372L402 154Z" fill="#15151D" opacity="0.1" />
        {/* Back rope handle */}
        <path d="M504 156C504 68 656 68 656 156" stroke="#15151D" strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Main bag body — warm pleated paper, lineless */}
        <path d="M392 146H746L774 444H364L392 146Z" fill="url(#bag-shade)" />
        {/* Side gusset perspective plane */}
        <path d="M686 146H746L774 444H704L686 146Z" fill="#E1D4BB" />
        {/* Subtle fold line */}
        <path d="M686 146L704 444" stroke="#15151D" strokeWidth="1.5" opacity="0.18" />
        {/* Front rope handle */}
        <path d="M490 174C490 92 612 92 612 174" stroke="#15151D" strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Eyelets */}
        <circle cx="490" cy="176" r="6" fill="#15151D" />
        <circle cx="612" cy="176" r="6" fill="#15151D" />
        {/* Editorial monogram emblem */}
        <rect x="468" y="220" width="152" height="152" rx="38" fill="#15151D" />
        <path
          d="M504 322V264L544 298L584 264V322"
          stroke="#FAF5EA"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="544" cy="256" r="12" fill="#FFD84D" />
      </g>

      {/* Angled corded hang tag */}
      <g data-layer="hero-tag" transform="translate(612 172) rotate(13)">
        <path d="M0 0C16 4 24 14 34 26" stroke="#15151D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M28 24H122L142 52L122 80H28V24Z" fill="#FFD84D" />
        <circle cx="46" cy="52" r="7" fill="#FAF5EA" />
        <path d="M68 46H108M68 60H96" stroke="#15151D" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Right hand + brass spending dial */}
      <g data-layer="hero-right">
        {/* Precision brass spending dial */}
        <g transform="translate(836 124)">
          <circle cx="64" cy="64" r="56" fill="#15151D" opacity="0.09" transform="translate(5 7)" />
          <circle cx="64" cy="64" r="54" fill="#FFD84D" />
          <path d="M64 20A44 44 0 0 1 108 64" stroke="#FF6E52" strokeWidth="11" strokeLinecap="round" />
          <circle cx="64" cy="64" r="14" fill="#15151D" />
          <path d="M64 64L92 38" stroke="#15151D" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        {/* Sculpted green sleeve */}
        <path
          d="M1108 444C1078 370 1030 310 982 280C958 266 926 270 908 292L978 444H1108Z"
          fill="#43C982"
        />
        <path
          d="M992 292C966 274 934 276 914 296L934 332L1010 314L992 292Z"
          fill="#32AE6D"
        />
        {/* Clean editorial hand */}
        <path
          d="M982 282C956 248 914 236 882 252C866 260 862 278 874 292C886 306 910 308 930 304L914 316C898 328 898 346 912 358C928 370 956 364 980 344L1002 322L982 282Z"
          fill="#FAF5EA"
        />
        <path d="M922 284L884 290M934 306L900 314M952 330L924 338" stroke="#15151D" strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />
      </g>
    </svg>
  );
}

export function IntroCommerceArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Organic soft yellow stage */}
      <g data-layer="intro-slab">
        <path
          d="M84 128C74 58 148 26 266 34C396 42 526 78 524 190C522 302 418 354 276 348C144 342 94 214 84 128Z"
          fill="#FFD84D"
        />
      </g>

      {/* Unfolding request folio */}
      <g transform="translate(88 84) rotate(-6 124 114)">
        <g data-layer="intro-folio">
          <rect x="10" y="12" width="246" height="232" rx="22" fill="#15151D" opacity="0.09" />
          <rect width="246" height="232" rx="22" fill="#FFFFFF" />
          <rect x="28" y="30" width="84" height="18" rx="9" fill="#7AA7FF" />
          <path d="M28 78H210M28 106H188M28 134H152" stroke="#15151D" strokeWidth="4" strokeLinecap="round" opacity="0.82" />
          <rect x="28" y="170" width="118" height="28" rx="14" fill="#63E09B" />
          <path d="M48 184H124" stroke="#15151D" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Sculptural vermilion shopping tote */}
      <g transform="translate(322 106) rotate(8 92 104)">
        <g data-layer="intro-tote">
          <path d="M52 44C52 -8 132 -8 132 44" stroke="#15151D" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M12 42H172L188 214H-4L12 42Z" fill="#FF6E52" />
          <path d="M138 42H172L188 214H148L138 42Z" fill="#E35538" />
          <rect x="40" y="96" width="96" height="72" rx="16" fill="#FAF5EA" />
          <path d="M62 124H112M62 142H96" stroke="#15151D" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/* Gate A — Single continuous tapered organic silk ribbon.
   Zero dotted road lines, zero disconnected paths, zero text overlaps. */
export function TimelineRibbonDesktop({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 2800"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle pale guide track */}
      <path
        d="M1140 80C1060 320 620 340 580 680C540 980 1080 1040 1040 1440C1000 1820 420 1760 400 2180C384 2500 720 2600 920 2780"
        stroke="#7AA7FF"
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.18"
      />
      {/* Live scrubbed silk ribbon (cornflower blue + subtle butter-yellow edge) */}
      <path
        data-ribbon-draw
        d="M1140 80C1060 320 620 340 580 680C540 980 1080 1040 1040 1440C1000 1820 420 1760 400 2180C384 2500 720 2600 920 2780"
        stroke="#7AA7FF"
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        data-ribbon-draw
        d="M1154 88C1074 328 634 348 594 688C554 988 1094 1048 1054 1448C1014 1828 434 1768 414 2188C398 2508 734 2608 934 2788"
        stroke="#FFD84D"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

export function TimelineRibbonMobile({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 390 2200"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M320 20C90 240 50 560 280 860C410 1060 70 1380 130 1740C160 1920 250 2060 300 2180"
        stroke="#7AA7FF"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.32"
      />
      <path
        d="M328 24C98 244 58 564 288 864C418 1064 78 1384 138 1744C168 1924 258 2064 308 2184"
        stroke="#FFD84D"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/* Chapter 01 — "One clear request." */
export function ChapterOneArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 580 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Dynamic paper dart that launches forward on scroll */}
      <g data-layer="ch1-dart">
        <path d="M364 96L524 44L470 156L428 118L364 96Z" fill="#FAF5EA" />
        <path d="M428 118L524 44L448 134Z" fill="#E3D9C4" />
        <path d="M364 96L524 44L428 118" stroke="#15151D" strokeWidth="1.8" strokeLinejoin="round" opacity="0.6" />
      </g>
      <path
        d="M276 196C318 168 352 142 388 114"
        stroke="#15151D"
        strokeWidth="2"
        strokeDasharray="3 12"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Sculpted editorial speech folio */}
      <g transform="translate(34 92)">
        <g data-layer="ch1-bubble">
          <path
            d="M36 8H328C346 8 360 22 360 40V168C360 186 346 200 328 200H148L84 248L96 200H36C18 200 4 186 4 168V40C4 22 18 8 36 8Z"
            fill="#15151D"
            opacity="0.09"
          />
          <path
            d="M28 0H320C338 0 352 14 352 32V160C352 178 338 192 320 192H140L76 240L88 192H28C10 192 -4 178 -4 160V32C-4 14 10 0 28 0Z"
            fill="#FFD84D"
          />
          <rect x="30" y="34" width="74" height="18" rx="9" fill="#15151D" />
          <path d="M30 82H296M30 112H260M30 142H196" stroke="#15151D" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>

      {/* Expressive ink forearm & warm cream hand */}
      <g transform="translate(152 280)">
        <g data-layer="ch1-hand">
          <path d="M-24 148L56 26C72 0 106 -6 134 10L164 28L96 148H-24Z" fill="#15151D" />
          <path
            d="M84 18C108 -14 148 -18 178 -2C194 8 198 24 188 38C178 52 156 54 134 50L148 64C162 76 160 94 144 106C128 116 102 110 82 94L62 74L84 18Z"
            fill="#FAF5EA"
          />
          <path d="M138 22L174 28M128 46L160 54" stroke="#15151D" strokeWidth="1.9" strokeLinecap="round" opacity="0.6" />
        </g>
      </g>
    </svg>
  );
}

/* Chapter 02 — "Better recommendations." (assembling bundle) */
export function ChapterTwoArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Organic coral backdrop */}
      <circle data-layer="ch2-disc" cx="304" cy="222" r="168" fill="#FF6E52" />

      {/* Left architectural parcel gliding inward */}
      <g transform="translate(48 122) rotate(-11 86 104)">
        <g data-layer="ch2-left">
          <rect x="8" y="10" width="164" height="198" rx="22" fill="#15151D" opacity="0.1" />
          <rect width="164" height="198" rx="22" fill="#FAF5EA" />
          <rect x="24" y="24" width="116" height="84" rx="12" fill="#FFD84D" />
          <path d="M46 86L82 42L118 86H46Z" fill="#7AA7FF" />
          <path d="M26 138H126M26 160H96" stroke="#15151D" strokeWidth="4.5" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>

      {/* Center curated emerald box */}
      <g transform="translate(208 82)">
        <g data-layer="ch2-box">
          <rect x="10" y="12" width="212" height="246" rx="24" fill="#15151D" opacity="0.12" />
          <rect width="212" height="246" rx="24" fill="#5EDB96" />
          <rect x="88" y="0" width="36" height="246" fill="#FAF5EA" />
          <rect x="64" y="112" width="84" height="84" rx="22" fill="#15151D" />
          <path d="M88 154H124M106 136V172" stroke="#FFD84D" strokeWidth="7.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Lid lifts & settles independently */}
      <g transform="translate(196 72)">
        <g data-layer="ch2-lid">
          <rect width="236" height="52" rx="14" fill="#FFD84D" />
          <path d="M118 0C84 -46 36 -20 76 0M118 0C152 -46 200 -20 160 0" fill="#FAF5EA" />
        </g>
      </g>

      {/* Right perforated price slip gliding inward */}
      <g transform="translate(422 154) rotate(10 64 94)">
        <g data-layer="ch2-right">
          <path
            d="M8 8H132V196L114 180L96 196L78 180L60 196L42 180L24 196L8 180V8Z"
            fill="#15151D"
            opacity="0.1"
          />
          <path
            d="M0 0H126V188L108 172L90 188L72 172L54 188L36 172L18 188L0 172V0Z"
            fill="#FFFFFF"
          />
          <rect x="22" y="24" width="54" height="9" rx="4.5" fill="#FF6E52" />
          <path d="M22 54H102M22 76H94M22 98H74M22 128H102" stroke="#15151D" strokeWidth="3.5" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </svg>
  );
}

/* Chapter 03 — "Your rules. Your budget." (live scrubbed spending boundary) */
export function ChapterThreeArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 580 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Emerald spending chamber */}
      <rect x="34" y="42" width="352" height="332" rx="34" fill="#5EDB96" />
      {/* Dashed vermilion spending boundary */}
      <path d="M386 24V396" stroke="#FF6E52" strokeWidth="5" strokeDasharray="10 10" strokeLinecap="round" />

      {/* Accepted offer locked inside chamber */}
      <g transform="translate(76 92)">
        <g data-layer="ch3-accepted">
          <rect x="8" y="8" width="246" height="122" rx="22" fill="#15151D" opacity="0.1" />
          <rect width="246" height="122" rx="22" fill="#FAF5EA" />
          <rect x="24" y="24" width="108" height="22" rx="11" fill="#FFD84D" />
          <path d="M24 72H180M24 94H136" stroke="#15151D" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
          <circle cx="210" cy="82" r="18" fill="#15151D" />
          <path d="M202 82L208 88L220 75" stroke="#63E09B" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Budget dial slider track + animated thumb */}
      <g transform="translate(76 258)">
        <rect width="272" height="22" rx="11" fill="#FAF5EA" />
        <rect data-layer="ch3-bar" width="176" height="22" rx="11" fill="#15151D" />
        <g data-layer="ch3-thumb">
          <circle cx="176" cy="11" r="24" fill="#FFD84D" />
          <circle cx="176" cy="11" r="7.5" fill="#15151D" />
        </g>
      </g>

      {/* Over-limit coral slip nudged outward past boundary */}
      <g transform="translate(414 148) rotate(8 64 56)">
        <g data-layer="ch3-blocked">
          <rect x="8" y="8" width="128" height="114" rx="22" fill="#15151D" opacity="0.12" />
          <rect width="128" height="114" rx="22" fill="#FF6E52" />
          <path d="M40 36L88 84M88 36L40 84" stroke="#FAF5EA" strokeWidth="7.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/* Chapter 04 — "A purchase you can trust." (unrolling receipt + wax seal stamp) */
export function ChapterFourArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 580 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Amber folio pocket */}
      <rect x="92" y="54" width="388" height="316" rx="34" fill="#FFD84D" />
      {/* Slot line */}
      <rect x="132" y="42" width="308" height="16" rx="8" fill="#15151D" />

      {/* Unrolling serrated receipt */}
      <g data-layer="ch4-receipt" transform="translate(152 24)">
        <path
          d="M10 10H276V372L252 350L228 372L204 350L180 372L156 350L132 372L108 350L84 372L60 350L36 372L10 350V10Z"
          fill="#15151D"
          opacity="0.11"
        />
        <path
          d="M0 0H266V362L242 340L218 362L194 340L170 362L146 340L122 362L98 340L74 362L50 340L26 362L0 340V0Z"
          fill="#FFFFFF"
        />
        <rect x="28" y="28" width="44" height="44" rx="12" fill="#15151D" />
        <path d="M40 58V44L50 52L60 44V58" stroke="#FAF5EA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M90 42H212M90 60H174" stroke="#15151D" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M28 96H238" stroke="#15151D" strokeWidth="2" strokeDasharray="4 8" opacity="0.35" />
        <path d="M28 128H176M206 128H238" stroke="#15151D" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M28 160H154M206 160H238" stroke="#15151D" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M28 192H188M206 192H238" stroke="#15151D" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M28 226H238" stroke="#15151D" strokeWidth="2" opacity="0.28" />
        <rect x="28" y="256" width="124" height="34" rx="17" fill="#5EDB96" />
        <path d="M48 273H132" stroke="#15151D" strokeWidth="3.8" strokeLinecap="round" />
        {/* Micro barcode */}
        <path
          d="M28 310V326M34 310V326M42 310V326M46 310V326M54 310V326M62 310V326M68 310V326M76 310V326M84 310V326M92 310V326"
          stroke="#15151D"
          strokeWidth="2.2"
          opacity="0.36"
        />

        {/* Vermilion wax seal that stamps into place */}
        <g data-layer="ch4-seal" transform="translate(206 274)">
          <circle cx="0" cy="0" r="32" fill="#FF6E52" />
          <path d="M-13 0L-3 10L16 -10" stroke="#FAF5EA" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

export function TrustGlyph({ variant }: { variant: "rules" | "check" | "record" }) {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none" aria-hidden="true">
      {variant === "rules" && (
        <>
          <rect x="4" y="14" width="56" height="36" rx="12" fill="#FFD84D" />
          <path d="M16 32H48" stroke="#15151D" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="32" r="8.5" fill="#15151D" />
        </>
      )}
      {variant === "check" && (
        <>
          <circle cx="32" cy="32" r="26" fill="#5EDB96" />
          <path d="M20 33L28 41L45 23" stroke="#15151D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {variant === "record" && (
        <>
          <path d="M14 8H50V56L41 49L32 56L23 49L14 56V8Z" fill="#FF6E52" />
          <path d="M23 24H41M23 34H36" stroke="#FAF5EA" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
