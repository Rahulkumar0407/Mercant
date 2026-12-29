"use client";

import * as React from "react";
import { C } from "../brand/tokens";

/* ────────────────────────────────────────────────────────────────────────────
   Mercant Editorial Art Kit
   Flat cut-paper editorial illustration: no gradients, no uniform outlines,
   selective ink line details, oversized gestures, confident curves.
   Shared palette keeps every asset in one visual world.
   ──────────────────────────────────────────────────────────────────────────── */

const P = {
  cream: "#FFF9EC",
  paper: C.paper,
  paperDeep: C.paperDeep,
  ink: C.ink,
  inkSoft: C.inkSoft,
  butter: C.butter,
  butterSoft: C.butterSoft,
  butterDeep: C.butterDeep,
  lavender: C.lavender,
  lavenderSoft: C.lavenderSoft,
  cobalt: C.cobalt,
  cobaltDeep: C.cobaltDeep,
  cobaltSoft: C.cobaltSoft,
  coral: C.coral,
  coralDeep: C.coralDeep,
  coralSoft: C.coralSoft,
  mint: C.mint,
  mintDeep: C.mintDeep,
  green: C.green,
  hair: C.hair,
  skinMira: C.skinPeach,
  skinDev: "#B36B45",
  oak: "#E8BD5C",
  oakDeep: "#B27B2C",
  white: "#FFFFFF",
} as const;

const INK_LINE = {
  fill: "none",
  stroke: P.ink,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ─── Mira · shopper ────────────────────────────────────────────────────────
   Hero pose: mid-stride, facing right, open hand pointing toward the thing she
   wants, coral tote on the back arm, lavender jacket, cobalt wide-leg trousers.
   */
export function EditorialMira({
  className = "",
  pose = "pointing",
}: {
  className?: string;
  pose?: "pointing" | "holdingBag";
}) {
  return (
    <svg
      viewBox="0 0 360 520"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* trailing leg */}
      <path
        d="M166 314 C154 342 138 366 131 394 C123 422 121 448 118 470 L160 472 C160 446 168 418 178 392 C188 366 198 340 204 318 Z"
        fill={P.cobaltDeep}
      />
      <path
        d="M148 342 C140 362 134 380 131 398"
        {...INK_LINE}
        stroke={P.ink}
        strokeOpacity="0.22"
        strokeWidth="1.6"
      />
      {/* trailing sneaker (toes left, slight lift) */}
      <g transform="rotate(-6 134 482)">
        <path
          d="M158 470 C142 468 128 472 118 480 C108 486 96 487 88 489 C84 490 84 496 88 497 L158 497 C164 497 168 491 166 485 Z"
          fill={P.cream}
        />
        <path
          d="M86 492 C106 490 136 490 166 490 L168 498 C140 501 108 501 86 499 Z"
          fill={P.coral}
        />
        <path d="M126 472 L122 482 M136 470 L132 482 M116 476 L112 485" {...INK_LINE} strokeWidth="1.8" />
        <path d="M112 486 C124 488 136 488 146 486" {...INK_LINE} stroke={P.coralDeep} strokeWidth="1.6" />
      </g>

      {/* front leg */}
      <path
        d="M192 314 C206 334 228 358 244 384 C260 410 276 442 282 472 L320 470 C314 438 300 406 280 376 C260 346 244 330 232 310 Z"
        fill={P.cobalt}
      />
      <path
        d="M212 330 C226 352 242 374 254 398 C266 422 274 444 278 460"
        {...INK_LINE}
        strokeOpacity="0.2"
        strokeWidth="1.6"
      />
      {/* crease pocket */}
      <path d="M214 338 C226 334 238 338 244 348" {...INK_LINE} strokeOpacity="0.28" strokeWidth="1.4" />
      {/* front sneaker */}
      <g transform="rotate(2 288 480)">
        <path
          d="M258 468 C278 462 298 466 314 476 C322 481 326 487 326 494 L256 494 C252 486 252 474 258 468 Z"
          fill={P.cream}
        />
        <path
          d="M252 489 C278 492 306 492 329 489 C333 495 330 500 324 500 L256 500 C250 500 248 494 252 489 Z"
          fill={P.coral}
        />
        <path d="M280 466 L274 477 M292 467 L286 478 M303 470 L297 480" {...INK_LINE} strokeWidth="1.8" />
        <path d="M284 480 C294 482 304 482 314 480" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.55" />
      </g>

      {/* waist / high-waisted band */}
      <path d="M166 304 L238 300 L240 320 L166 320 Z" fill={P.cobaltDeep} />
      <path d="M178 304 C196 308 216 306 232 302" {...INK_LINE} stroke={P.cream} strokeOpacity="0.35" strokeWidth="2" />

      {/* neck */}
      <path d="M188 136 C188 152 186 166 182 178 L214 186 C216 170 216 152 212 138 Z" fill={P.skinMira} />
      <path d="M192 142 C198 152 204 154 212 146" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.35" strokeWidth="1.6" />

      {/* tee under jacket */}
      <path
        d="M174 176 C186 172 208 172 220 182 L226 306 L172 306 Z"
        fill={P.cream}
      />
      <path d="M186 182 C192 196 208 198 214 184" {...INK_LINE} strokeWidth="2" />
      <path d="M198 202 C202 236 202 272 198 302" {...INK_LINE} stroke={P.ink} strokeOpacity="0.12" strokeWidth="1.4" />

      {/* jacket back panel */}
      <path
        d="M148 172 C162 164 180 168 188 180 C178 212 172 260 174 306 L144 310 C138 262 140 212 148 172 Z"
        fill={P.lavender}
      />
      <path
        d="M158 190 C154 218 152 250 154 282"
        {...INK_LINE}
        stroke={P.cobaltDeep}
        strokeOpacity="0.35"
        strokeWidth="1.6"
      />
      {/* pocket */}
      <path
        d="M152 252 C160 250 168 252 172 256 L170 284 C164 288 156 288 150 284 Z"
        fill={P.lavenderSoft}
        stroke={P.ink}
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* jacket front panel */}
      <path
        d="M212 178 C224 180 232 188 236 196 L244 308 L212 306 L208 232 L202 190 Z"
        fill={P.lavender}
      />
      <path
        d="M228 202 C232 234 234 270 236 298"
        {...INK_LINE}
        stroke={P.cobaltDeep}
        strokeOpacity="0.35"
        strokeWidth="1.6"
      />
      {/* lapel detail */}
      <path d="M206 182 L194 214 L204 220" {...INK_LINE} stroke={P.cobaltDeep} strokeOpacity="0.55" strokeWidth="2" />
      <path d="M216 184 L226 212 L216 218" {...INK_LINE} stroke={P.cobaltDeep} strokeOpacity="0.55" strokeWidth="2" />
      {/* coral star pin */}
      <path
        d="M224 226 L226.8 232.6 L233.8 233.2 L228.4 237.6 L230 244.4 L224 241 L218 244.4 L219.6 237.6 L214.2 233.2 L221.2 232.6 Z"
        fill={P.coral}
      />

      {/* back arm sleeve */}
      <path
        d="M150 170 C136 188 120 212 106 232 L134 250 C150 230 164 206 172 184 Z"
        fill={P.lavender}
      />
      <path d="M106 230 C116 232 126 238 134 248 L128 258 C120 246 112 242 102 240 Z" fill={P.cobaltSoft} />
      <path d="M116 204 C122 218 130 230 140 236" {...INK_LINE} stroke={P.cobaltDeep} strokeOpacity="0.3" strokeWidth="1.6" />

      {/* tote bag hanging from back hand */}
      <g>
        <path
          d="M92 342 C90 330 102 322 118 324 C136 326 152 320 158 332 L174 460 C176 474 166 484 152 484 L82 484 C68 484 60 474 62 460 Z"
          fill={P.coral}
        />
        <path
          d="M72 352 C88 346 108 348 124 344 C140 340 152 338 156 344"
          {...INK_LINE}
          stroke={P.coralDeep}
          strokeWidth="2.4"
          strokeOpacity="0.7"
        />
        <path d="M76 460 C104 466 140 466 170 458" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M96 366 C92 396 90 428 92 456" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.35" strokeWidth="1.6" />
        <path d="M146 358 C150 390 154 424 154 454" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.35" strokeWidth="1.6" />
        {/* cream flower print */}
        <g transform="translate(116 410)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-13"
              rx="7"
              ry="12"
              fill={P.cream}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="7.5" fill={P.butter} />
          <circle r="3.4" fill={P.coralDeep} opacity="0.65" />
        </g>
        {/* rope handles */}
        <path d="M96 342 C98 310 118 288 140 284" fill="none" stroke={P.butter} strokeWidth="9" strokeLinecap="round" />
        <path d="M146 336 C146 310 146 296 142 284" fill="none" stroke={P.butter} strokeWidth="9" strokeLinecap="round" />
        <path
          d="M98 340 C100 312 118 290 140 286"
          {...INK_LINE}
          stroke={P.butterDeep}
          strokeWidth="1.4"
          strokeOpacity="0.5"
        />
      </g>

      {/* back forearm + hand holding tote */}
      <path d="M128 246 C132 264 138 278 142 290" fill="none" stroke={P.skinMira} strokeWidth="18" strokeLinecap="round" />
      <path d="M128 252 C132 266 136 278 140 286" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.25" strokeWidth="1.4" />
      <g>
        <path
          d="M132 286 C140 282 150 282 156 288 C162 294 160 304 152 306 C144 308 134 304 132 296 Z"
          fill={P.skinMira}
        />
        <path d="M140 290 C146 292 152 296 154 302" {...INK_LINE} strokeWidth="1.5" />
        <path d="M136 298 C142 300 148 302 150 306" {...INK_LINE} strokeWidth="1.4" />
      </g>

      {/* front arm: sleeve, forearm, pointing hand */}
      <path
        d="M216 178 C240 180 262 192 280 210 L268 234 C250 220 230 210 210 204 Z"
        fill={P.lavender}
      />
      <path d="M264 206 C274 210 282 218 288 228 L274 240 C268 232 262 226 254 222 Z" fill={P.cobaltSoft} />
      <path d="M232 188 C246 196 260 204 272 214" {...INK_LINE} stroke={P.cobaltDeep} strokeOpacity="0.3" strokeWidth="1.6" />

      <path d="M274 226 C288 214 306 202 322 192" fill="none" stroke={P.skinMira} strokeWidth="17" strokeLinecap="round" />
      <path d="M276 230 C292 218 306 206 322 198" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.22" strokeWidth="1.4" />
      {/* bracelet */}
      <path d="M313 190 C318 193 322 196 324 201" {...INK_LINE} stroke={P.butterDeep} strokeWidth="4.5" />
      {/* pointing hand, index extended */}
      <g>
        <path
          d="M318 184 C328 176 340 170 352 164 C357 162 360 168 356 172 L340 184 C346 184 352 186 356 188 C362 190 360 198 354 198 C348 198 344 198 340 200 C346 202 350 206 348 211 C346 216 336 216 330 212 C322 208 316 200 314 193 Z"
          fill={P.skinMira}
        />
        <path d="M332 182 C336 185 338 188 338 192" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.6" />
        <path d="M338 198 C344 198 350 198 354 196" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M334 206 C340 206 346 204 348 201" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M320 188 C324 194 328 202 332 208" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.45" />
      </g>

      {/* head */}
      <path
        d="M166 134 C152 122 146 104 148 86 C150 64 168 48 190 46 C214 44 234 58 238 80 C239 86 237 90 241 97 L247 107 C250 112 245 116 239 116 C237 124 231 132 220 136 C206 142 184 142 166 134 Z"
        fill={P.skinMira}
      />
      {/* hair mass */}
      <path
        d="M170 134 C144 124 132 102 136 78 C142 48 166 28 198 26 C220 25 236 38 240 58 C230 52 220 54 210 60 C200 66 190 78 184 92 C178 106 174 122 170 134 Z"
        fill={P.hair}
      />
      {/* bun + coral tie */}
      <circle cx="132" cy="58" r="30" fill={P.hair} />
      <path
        d="M112 76 C124 84 142 80 150 66"
        fill="none"
        stroke={P.coral}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M114 78 C126 86 144 82 152 68" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.6" strokeWidth="1.6" />
      <path d="M122 48 C128 40 138 36 148 38" {...INK_LINE} stroke={P.inkSoft} strokeWidth="2" strokeOpacity="0.9" />
      <path d="M158 96 C154 106 154 116 158 126" fill="none" stroke={P.hair} strokeWidth="8" strokeLinecap="round" />
      <path d="M150 78 C164 72 182 68 198 66" fill="none" stroke={P.hair} strokeWidth="12" strokeLinecap="round" />
      {/* loose strand */}
      <path d="M186 62 C198 54 212 52 224 56" {...INK_LINE} stroke={P.hair} strokeWidth="2.4" />

      {/* ear */}
      <ellipse cx="172" cy="104" rx="10" ry="13" fill={P.skinMira} />
      <path d="M169 99 C174 98 177 102 176 108" {...INK_LINE} strokeWidth="1.8" />
      <circle cx="166" cy="122" r="6.5" fill="none" stroke={P.butterDeep} strokeWidth="3.4" />

      {/* face details */}
      <g className="ed-eye">
        <ellipse cx="218" cy="88" rx="4.4" ry="5.4" fill={P.ink} />
        <circle cx="219.8" cy="86.2" r="1.4" fill={P.cream} />
      </g>
      <path d="M203 76 C212 70 224 70 232 76" {...INK_LINE} stroke={P.hair} strokeWidth="2.6" />
      <path d="M230 108 C234 111 238 112 241 111" {...INK_LINE} stroke={P.inkSoft} strokeWidth="1.7" />
      <path
        d="M224 121 C231 127 239 125 243 119 C238 129 228 130 222 124 Z"
        fill={P.coralDeep}
      />
      <path d="M222 124 C228 131 238 130 243 121" {...INK_LINE} stroke={P.coralDeep} strokeWidth="1.6" />
      <circle cx="201" cy="108" r="9" fill={P.coral} opacity="0.28" />
    </svg>
  );
}

/* ─── Dev · merchant ────────────────────────────────────────────────────────
   Hero pose: turned left toward the shopper, open palm presenting the display,
   mint shirt under a butter apron, ink trousers, glasses and a cropped beard.
   */
export function EditorialDev({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 500"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* legs */}
      <path
        d="M124 330 C118 370 114 416 114 452 L158 454 C160 418 164 372 170 332 Z"
        fill={P.inkSoft}
      />
      <path
        d="M182 332 C188 374 196 418 200 454 L244 452 C240 414 234 368 224 326 Z"
        fill={P.inkSoft}
      />
      <path d="M140 356 C136 390 134 420 134 444" {...INK_LINE} stroke={P.paper} strokeOpacity="0.16" strokeWidth="1.6" />
      <path d="M206 354 C212 390 218 420 220 444" {...INK_LINE} stroke={P.paper} strokeOpacity="0.16" strokeWidth="1.6" />
      {/* shoes */}
      <g>
        <path
          d="M158 450 C138 450 118 456 104 466 C96 471 90 476 88 482 L160 484 C166 484 170 476 168 468 Z"
          fill={P.cream}
        />
        <path d="M88 477 C112 480 138 482 168 482 L168 490 C140 492 110 490 86 486 Z" fill={P.butterDeep} />
        <path d="M126 458 L120 470 M138 456 L132 468 M112 462 L106 472" {...INK_LINE} strokeWidth="1.8" />
        <path d="M118 474 C132 476 146 476 158 474" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.5" />
      </g>
      <g>
        <path
          d="M202 452 C222 448 246 452 264 462 C274 467 282 474 284 480 L204 484 C198 478 198 462 202 452 Z"
          fill={P.cream}
        />
        <path d="M282 474 C258 478 230 480 200 480 L200 488 C234 490 264 488 286 484 Z" fill={P.butterDeep} />
        <path d="M226 452 L232 464 M240 454 L246 466 M254 458 L260 470" {...INK_LINE} strokeWidth="1.8" />
        <path d="M218 474 C236 476 256 474 272 470" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.5" />
      </g>

      {/* neck */}
      <path d="M172 138 C172 154 170 168 166 180 L204 190 C208 172 210 154 206 138 Z" fill={P.skinDev} />

      {/* shirt torso */}
      <path
        d="M130 178 C156 164 214 164 242 182 C250 230 246 286 236 334 L132 334 C116 292 116 228 130 178 Z"
        fill={P.mint}
      />
      <path d="M160 186 C156 236 152 286 150 330" {...INK_LINE} stroke={P.mintDeep} strokeOpacity="0.4" strokeWidth="1.6" />
      <path d="M226 188 C232 236 234 286 232 330" {...INK_LINE} stroke={P.mintDeep} strokeOpacity="0.4" strokeWidth="1.6" />
      {/* collar */}
      <path d="M164 172 C172 184 182 190 192 192 L178 204 L160 186 Z" fill={P.cream} />
      <path d="M202 172 C194 184 186 190 180 192 L192 206 L212 184 Z" fill={P.cream} />
      <path d="M164 174 C172 184 182 190 190 192" {...INK_LINE} strokeWidth="1.8" />
      <path d="M202 174 C194 184 186 190 178 192" {...INK_LINE} strokeWidth="1.8" />

      {/* right arm (image right) tucked toward apron pocket */}
      <path
        d="M236 184 C260 198 274 222 278 248 L254 258 C248 236 238 218 224 206 Z"
        fill={P.mint}
      />
      <path d="M258 250 C268 252 276 258 280 266 L262 276 C258 268 252 262 246 258 Z" fill={P.cream} />
      <path d="M232 196 C248 210 260 228 266 246" {...INK_LINE} stroke={P.mintDeep} strokeOpacity="0.4" strokeWidth="1.6" />
      <path d="M256 270 C254 288 246 302 238 312" fill="none" stroke={P.skinDev} strokeWidth="19" strokeLinecap="round" />
      {/* hand resting at apron pocket */}
      <path d="M232 304 C242 300 252 304 254 314 C255 322 246 330 236 326 C228 322 226 310 232 304 Z" fill={P.skinDev} />
      <path d="M236 310 C242 312 246 316 248 322" {...INK_LINE} strokeWidth="1.4" />

      {/* apron */}
      <path
        d="M166 186 C180 180 198 180 212 188 L224 250 C236 286 248 336 258 384 C262 400 252 408 238 408 L140 408 C124 408 114 398 120 382 C132 336 144 288 152 250 Z"
        fill={P.butter}
      />
      <path d="M170 188 C164 214 160 238 158 258" {...INK_LINE} stroke={P.butterDeep} strokeWidth="2" strokeOpacity="0.65" />
      <path d="M208 190 C216 214 222 238 226 260" {...INK_LINE} stroke={P.butterDeep} strokeWidth="2" strokeOpacity="0.65" />
      <path d="M154 192 C154 172 176 160 190 160 C206 160 222 174 224 194" {...INK_LINE} stroke={P.butterDeep} strokeWidth="5" />
      <path d="M154 200 C154 178 176 164 190 164 C206 164 224 178 226 198" {...INK_LINE} stroke={P.butter} strokeWidth="9" />
      {/* apron pocket + utensils */}
      <g>
        <path
          d="M166 320 C182 316 204 316 218 322 L214 360 C204 366 180 366 168 358 Z"
          fill={P.butterSoft}
          stroke={P.ink}
          strokeOpacity="0.4"
          strokeWidth="1.8"
        />
        <path d="M172 322 L172 352" {...INK_LINE} stroke={P.butterDeep} strokeWidth="1.6" strokeDasharray="3 5" />
        <path d="M186 320 L184 296 L193 298 L194 320 Z" fill={P.coral} stroke={P.ink} strokeOpacity="0.4" strokeWidth="1.4" />
        <path d="M202 320 L206 300 L214 304 L210 322 Z" fill={P.cobalt} stroke={P.ink} strokeOpacity="0.4" strokeWidth="1.4" />
      </g>
      {/* apron fold + hem */}
      <path d="M134 388 C168 398 214 398 250 386" {...INK_LINE} stroke={P.butterDeep} strokeOpacity="0.45" strokeWidth="2" />
      <path d="M176 224 C186 250 192 280 194 310" {...INK_LINE} stroke={P.butterDeep} strokeOpacity="0.28" strokeWidth="1.8" />
      {/* small mercant label */}
      <g transform="translate(190 210) rotate(-2)">
        <rect x="-28" y="0" width="56" height="20" rx="4" fill={P.cream} stroke={P.ink} strokeOpacity="0.35" strokeWidth="1.5" />
        <text
          x="0"
          y="14"
          textAnchor="middle"
          fontFamily="var(--font-instrument-serif)"
          fontStyle="italic"
          fontSize="13"
          fill={P.ink}
        >
          mercant
        </text>
      </g>
      {/* coral neckerchief */}
      <path d="M164 164 C176 178 196 180 208 166 C206 186 194 198 180 200 C170 190 164 178 164 164 Z" fill={P.coral} />
      <path d="M180 200 C184 210 188 218 188 226 C182 218 176 212 172 208 Z" fill={P.coralDeep} />

      {/* presenting arm (image left) */}
      <path
        d="M132 180 C112 188 94 208 80 232 L106 250 C120 230 136 214 152 204 Z"
        fill={P.mint}
      />
      <path d="M106 250 C116 232 132 216 148 208" {...INK_LINE} stroke={P.mintDeep} strokeOpacity="0.4" strokeWidth="1.6" />
      <path d="M76 232 C86 236 98 242 104 250 L96 264 C88 254 78 246 68 242 Z" fill={P.cream} />
      <path d="M74 236 C82 240 92 246 100 254" {...INK_LINE} stroke={P.mintDeep} strokeOpacity="0.5" strokeWidth="1.6" />
      <path d="M92 246 C80 232 68 218 54 204" fill="none" stroke={P.skinDev} strokeWidth="20" strokeLinecap="round" />
      <path d="M92 246 C80 232 68 218 56 206" {...INK_LINE} stroke={P.coralDeep} strokeOpacity="0.2" strokeWidth="1.4" />
      {/* open presenting hand */}
      <g>
        <path
          d="M58 196 C50 188 38 180 26 176 C20 174 16 179 21 183 L36 193 C28 192 20 193 15 196 C8 199 10 206 17 206 C25 206 32 205 37 206 C30 209 25 214 27 219 C29 224 38 222 44 218 C52 214 60 208 64 202 Z"
          fill={P.skinDev}
        />
        <path d="M40 192 C36 196 32 200 28 201" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.55" />
        <path d="M36 206 C32 208 28 212 30 216" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.55" />
        <path d="M50 190 C46 198 42 206 40 212" {...INK_LINE} strokeWidth="1.4" strokeOpacity="0.4" />
        <circle cx="56" cy="214" r="7.5" fill="none" stroke={P.butterDeep} strokeWidth="3.2" />
      </g>

      {/* head */}
      <path
        d="M178 52 C154 50 136 66 134 88 C132 96 135 102 130 110 L121 122 C118 127 123 132 130 131 C132 140 140 148 152 151 C170 156 196 152 212 142 C230 132 238 114 238 92 C238 68 216 52 190 51 Z"
        fill={P.skinDev}
      />
      {/* beard */}
      <path
        d="M128 122 C134 128 142 130 150 128 C154 142 166 150 180 152 C198 154 214 148 224 136 C226 148 218 160 204 166 C188 173 166 172 150 164 C136 156 128 140 128 122 Z"
        fill={P.hair}
      />
      <path
        d="M136 128 C142 148 158 162 180 164 C198 166 214 158 222 146"
        {...INK_LINE}
        stroke={P.hair}
        strokeWidth="3"
      />
      {/* smile inside beard */}
      <path d="M148 138 C156 146 166 150 178 149" {...INK_LINE} stroke={P.cream} strokeWidth="2.6" />
      <path d="M145 136 C155 147 170 151 182 149" {...INK_LINE} stroke={P.ink} strokeWidth="2" strokeOpacity="0.7" />

      {/* hair top */}
      <path
        d="M134 90 C132 64 154 42 184 40 C216 38 240 56 242 84 C242 94 238 100 232 104 C230 86 220 74 206 70 C188 64 168 68 154 78 C146 84 140 90 134 90 Z"
        fill={P.hair}
      />
      <path d="M160 52 C174 44 194 42 210 48" {...INK_LINE} stroke={P.inkSoft} strokeWidth="2.2" />
      <path d="M140 78 C148 68 160 62 174 60" {...INK_LINE} stroke={P.inkSoft} strokeWidth="2" />

      {/* ear */}
      <ellipse cx="226" cy="108" rx="10" ry="13" fill={P.skinDev} />
      <path d="M226 102 C231 102 233 108 230 113" {...INK_LINE} strokeWidth="1.8" />
      <circle cx="232" cy="126" r="7" fill="none" stroke={P.butterDeep} strokeWidth="3.4" />

      {/* glasses + eye + brow */}
      <path d="M140 84 C148 76 160 76 168 82" {...INK_LINE} stroke={P.hair} strokeWidth="3" />
      <circle cx="160" cy="96" r="13" fill={P.butterSoft} fillOpacity="0.55" stroke={P.ink} strokeWidth="2.6" />
      <path d="M173 94 C190 90 210 94 224 102" {...INK_LINE} stroke={P.ink} strokeWidth="2.2" />
      <g className="ed-eye">
        <ellipse cx="157" cy="96" rx="4" ry="5" fill={P.ink} />
        <circle cx="158.6" cy="94.4" r="1.3" fill={P.cream} />
      </g>
      <path d="M146 108 C151 112 158 113 164 111" {...INK_LINE} strokeWidth="1.7" strokeOpacity="0.6" />
      <path d="M134 112 C137 117 142 118 147 116" {...INK_LINE} strokeWidth="1.8" />
      <circle cx="172" cy="112" r="8" fill={P.coral} opacity="0.24" />
    </svg>
  );
}

/* ─── Storefront ─────────────────────────────────────────────────────────────
   A friendly corner shop: oversized coral striped awning, butter signboard,
   cobalt display window showing the desk set, mint door with an "open" tag.
   */
export function EditorialStorefront({ className = "" }: { className?: string }) {
  const stripes = 9;
  const stripeW = 500 / stripes;
  return (
    <svg
      viewBox="0 0 560 480"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* side wall shadow plane */}
      <path d="M500 176 L516 188 L516 458 L500 470 Z" fill={P.paperDeep} />
      {/* wall */}
      <rect x="66" y="176" width="436" height="286" rx="6" fill={P.cream} />
      <path d="M66 176 L502 176" {...INK_LINE} stroke={P.ink} strokeWidth="2.4" strokeOpacity="0.8" />
      <path d="M66 186 C156 192 356 190 502 184" {...INK_LINE} stroke={P.paperDeep} strokeWidth="10" />
      {/* base slab */}
      <path d="M52 452 L516 452 L528 466 L42 466 Z" fill={P.paperDeep} />
      <path d="M52 452 L516 452" {...INK_LINE} stroke={P.ink} strokeWidth="2.4" />

      {/* signboard */}
      <g transform="rotate(-1.5 280 92)">
        <path d="M206 66 L354 66" {...INK_LINE} stroke={P.ink} strokeWidth="2.4" />
        <path d="M226 66 L226 78 M334 66 L334 78" {...INK_LINE} stroke={P.ink} strokeWidth="2.4" />
        <rect x="180" y="76" width="200" height="56" rx="12" fill={P.butter} stroke={P.ink} strokeWidth="2.6" />
        <text
          x="280"
          y="115"
          textAnchor="middle"
          fontFamily="var(--font-instrument-serif)"
          fontStyle="italic"
          fontSize="38"
          fill={P.ink}
        >
          mercant
        </text>
        <path d="M158 102 L164 110 L174 108 L170 118 L176 126 L166 126 L160 134 L156 124 L146 122 L152 114 Z" fill={P.coral} />
        <path d="M402 108 L406 115 L414 113 L411 121 L416 127 L408 127 L403 134 L400 126 L392 124 L397 118 Z" fill={P.cobalt} />
      </g>

      {/* awning */}
      <g>
        {/* shadow band on wall */}
        <path d="M52 198 L508 198 L508 218 C420 224 180 224 52 218 Z" fill={P.paperDeep} />
        {Array.from({ length: stripes }).map((_, i) => {
          const x0 = 32 + i * stripeW;
          const x1 = x0 + stripeW;
          const isCoral = i % 2 === 0;
          return (
            <g key={i}>
              <path
                d={`M ${x0 + 14} 126 L ${x1 + 14} 126 L ${x1 + 2} 188 Q ${(x0 + x1) / 2 + 2} 208 ${x0 + 2} 188 Z`}
                fill={isCoral ? P.coral : P.cream}
              />
              <path
                d={`M ${x0 + 2} 188 Q ${(x0 + x1) / 2 + 2} 208 ${x1 + 2} 188`}
                {...INK_LINE}
                stroke={isCoral ? P.coralDeep : P.paperDeep}
                strokeWidth="2"
                strokeOpacity="0.8"
              />
            </g>
          );
        })}
        {/* awning top ledge */}
        <path d="M44 122 C176 114 396 114 532 122 L526 140 C392 132 180 132 50 140 Z" fill={P.coralDeep} />
        <path d="M44 122 C176 114 396 114 532 122" {...INK_LINE} stroke={P.ink} strokeWidth="2.4" />
        <path d="M82 128 C98 152 120 172 138 186" {...INK_LINE} stroke={P.cream} strokeOpacity="0.28" strokeWidth="5" />
        <path d="M236 124 C244 148 252 168 258 186" {...INK_LINE} stroke={P.cream} strokeOpacity="0.2" strokeWidth="5" />
        <path d="M404 122 C398 146 392 166 386 184" {...INK_LINE} stroke={P.cream} strokeOpacity="0.28" strokeWidth="5" />
      </g>

      {/* display window */}
      <g>
        <rect x="92" y="232" width="248" height="166" rx="20" fill={P.cobalt} stroke={P.ink} strokeWidth="3" />
        {/* window valance */}
        <path d="M96 238 C138 250 180 236 216 250 C250 238 296 250 336 236 L336 252 C296 264 250 254 216 264 C180 252 138 264 96 252 Z" fill={P.butter} />
        {/* window shelf */}
        <rect x="104" y="366" width="224" height="12" rx="4" fill={P.butter} />
        <path d="M104 372 L328 372" {...INK_LINE} stroke={P.ink} strokeOpacity="0.35" strokeWidth="1.6" />
        {/* mini lamp in window */}
        <g transform="translate(128 276)">
          <path d="M6 46 C10 26 25 12 44 12 C63 12 77 26 81 46 Z" fill={P.coral} />
          <path d="M0 46 L87 46 L82 56 L5 56 Z" fill={P.butter} />
          <path d="M40 56 L40 80" {...INK_LINE} stroke={P.cream} strokeWidth="5" />
          <path d="M26 80 C30 74 50 74 54 80 L58 90 L22 90 Z" fill={P.butter} />
          <path d="M6 46 C10 26 25 12 44 12 C63 12 77 26 81 46" {...INK_LINE} stroke={P.coralDeep} strokeWidth="2" />
          <path d="M66 56 C70 62 70 68 68 72" {...INK_LINE} stroke={P.butter} strokeWidth="2.4" />
          <circle cx="68" cy="76" r="4" fill={P.butter} />
        </g>
        {/* mini laptop stand in window */}
        <g transform="translate(222 300)">
          <path d="M14 26 L68 20 L74 44 L20 50 Z" fill={P.cobaltSoft} stroke={P.ink} strokeWidth="2" />
          <path d="M18 28 L64 23 L68 40 L22 45 Z" fill={P.cobaltDeep} />
          <path d="M34 34 L48 32 M36 38 L46 37" {...INK_LINE} stroke={P.cream} strokeWidth="2" />
          <path d="M20 50 L74 44 L84 58 L30 64 Z" fill={P.cream} stroke={P.ink} strokeWidth="2" />
          <path d="M28 64 L34 78 L42 77 L38 63 Z" fill={P.oak} />
          <path d="M70 57 L76 72 L84 71 L80 56 Z" fill={P.oak} />
          <path d="M26 78 L86 72 L88 78 L28 84 Z" fill={P.oakDeep} />
        </g>
        {/* price tags in window */}
        <g transform="translate(112 312) rotate(-6)">
          <rect x="0" y="0" width="34" height="20" rx="4" fill={P.cream} />
          <path d="M8 8 L26 8 M8 13 L20 13" {...INK_LINE} strokeWidth="2" strokeOpacity="0.75" />
        </g>
        {/* glass reflections */}
        <path d="M108 262 L144 240 M118 272 L158 246" {...INK_LINE} stroke={P.cream} strokeOpacity="0.22" strokeWidth="7" />
        {/* window frame inner line */}
        <rect x="104" y="244" width="224" height="142" rx="12" fill="none" stroke={P.cream} strokeOpacity="0.35" strokeWidth="2" />
      </g>

      {/* flower box under window */}
      <g>
        <path d="M96 402 L336 402 L326 434 C324 440 318 442 312 442 L120 442 C112 442 106 438 104 432 Z" fill={P.coral} />
        <path d="M96 402 L336 402 L333 412 L100 412 Z" fill={P.coralDeep} />
        <path d="M126 404 C112 388 100 384 88 386 C96 398 108 406 124 410 Z" fill={P.mint} />
        <path d="M150 404 C140 384 124 374 110 372 C116 388 132 400 148 408 Z" fill={P.mintDeep} />
        <path d="M286 404 C300 386 316 380 330 382 C322 396 308 406 290 410 Z" fill={P.mint} />
        <path d="M258 404 C270 384 286 374 300 372 C294 388 280 400 262 408 Z" fill={P.mintDeep} />
        {/* flowers */}
        {[
          [132, 386, P.butter],
          [168, 378, P.lavender],
          [206, 388, P.butter],
          [246, 380, P.cream],
          [284, 388, P.butter],
        ].map(([cx, cy, col], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            {[0, 72, 144, 216, 288].map((d) => (
              <ellipse key={d} cx="0" cy="-7" rx="4" ry="6.5" fill={col as string} />
            ))}
            <circle r="3.6" fill={P.coral} />
          </g>
        ))}
      </g>

      {/* door */}
      <g>
        <path
          d="M368 462 L368 274 C368 248 390 232 418 232 C446 232 468 248 468 274 L468 462 Z"
          fill={P.mint}
          stroke={P.ink}
          strokeWidth="3"
        />
        <path
          d="M380 452 L380 280 C380 260 396 246 418 246 C440 246 456 260 456 280 L456 452 Z"
          fill="none"
          stroke={P.mintDeep}
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <circle cx="418" cy="294" r="19" fill={P.cobalt} stroke={P.ink} strokeWidth="2.4" />
        <path d="M410 294 L422 282 M420 298 L432 286" {...INK_LINE} stroke={P.cream} strokeOpacity="0.4" strokeWidth="4" />
        {/* handle */}
        <circle cx="386" cy="366" r="6" fill={P.butter} stroke={P.ink} strokeWidth="2" />
        <path d="M386 372 L386 390" {...INK_LINE} stroke={P.butterDeep} strokeWidth="5" />
        {/* kick plate */}
        <path d="M372 436 L464 436 L464 452 L372 452 Z" fill={P.mintDeep} opacity="0.28" />
        {/* open tag */}
        <g transform="rotate(6 442 322)">
          <path d="M430 300 C436 290 448 286 456 288" {...INK_LINE} strokeWidth="1.8" />
          <rect x="424" y="300" width="52" height="24" rx="6" fill={P.butter} stroke={P.ink} strokeWidth="2" />
          <text
            x="450"
            y="316"
            textAnchor="middle"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10"
            letterSpacing="0.06em"
            fill={P.ink}
          >
            open
          </text>
        </g>
        {/* doormat */}
        <path d="M356 462 L478 462 L490 476 L344 476 Z" fill={P.coral} />
        <path d="M376 466 L460 466 M368 471 L470 471" {...INK_LINE} stroke={P.cream} strokeOpacity="0.55" strokeWidth="2" />
      </g>

      {/* hanging plant on left */}
      <g>
        <path d="M76 220 C72 244 70 266 74 286" {...INK_LINE} stroke={P.ink} strokeWidth="2" />
        <path d="M52 286 L100 286 L92 322 C90 330 84 334 76 334 C68 334 62 330 60 322 Z" fill={P.butter} stroke={P.ink} strokeWidth="2" />
        <path d="M76 280 C68 264 56 258 46 258 C50 272 60 282 74 286 Z" fill={P.mintDeep} />
        <path d="M78 282 C84 262 96 254 108 254 C104 270 94 280 80 286 Z" fill={P.mint} />
        <path d="M70 284 C60 280 50 284 44 292 C54 296 66 294 74 288 Z" fill={P.mint} />
      </g>

      {/* scalloped side details: small wall patch + stars */}
      <path d="M472 214 C486 204 500 208 506 220 C504 242 500 274 498 300 L470 300 Z" fill={P.butter} />
      <path d="M482 240 L486 248 L494 246 L490 254 L496 260 L488 260 L484 268 L480 260 L472 258 L478 252 Z" fill={P.coral} />
      <path d="M488 278 L491 284 L498 283 L494 289 L498 295 L491 294 L488 300 L485 294 L478 293 L482 287 Z" fill={P.cobalt} />
    </svg>
  );
}

/* ─── Warm reading lamp ────────────────────────────────────────────────────── */
export function EditorialLamp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 270"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* flat light pool */}
      <circle cx="110" cy="88" r="98" fill={P.butterSoft} />
      <circle cx="110" cy="88" r="74" fill={P.butter} opacity="0.55" />
      {/* pull cord */}
      <path d="M162 116 C166 140 166 164 162 182" {...INK_LINE} stroke={P.ink} strokeWidth="2.2" />
      <circle cx="162" cy="188" r="5.5" fill={P.coral} />
      {/* stem */}
      <path d="M103 112 L117 112 L114 208 L106 208 Z" fill={P.cobalt} />
      <path d="M104 136 C108 138 112 138 116 136" {...INK_LINE} stroke={P.cobaltDeep} strokeWidth="2.2" />
      <circle cx="110" cy="122" r="6" fill={P.cream} stroke={P.ink} strokeWidth="2" />
      {/* base */}
      <path
        d="M58 222 C58 208 78 196 110 196 C142 196 162 208 162 222 C162 238 142 248 110 248 C78 248 58 238 58 222 Z"
        fill={P.cobalt}
      />
      <path
        d="M72 220 C78 226 92 230 110 230 C128 230 142 226 148 220"
        {...INK_LINE}
        stroke={P.cream}
        strokeOpacity="0.35"
        strokeWidth="3"
      />
      <rect x="142" y="216" width="12" height="6" rx="3" fill={P.butter} />
      {/* shade */}
      <path
        d="M28 118 C32 78 56 40 86 26 C94 22 126 22 134 26 C164 40 188 78 192 118 Z"
        fill={P.coral}
      />
      <path d="M28 118 L192 118 L184 132 C150 138 70 138 36 132 Z" fill={P.butter} />
      <path
        d="M36 132 C70 138 150 138 184 132"
        {...INK_LINE}
        stroke={P.coralDeep}
        strokeWidth="2.2"
      />
      <path d="M56 100 C64 78 76 58 92 42" {...INK_LINE} stroke={P.cream} strokeOpacity="0.55" strokeWidth="5" />
      <path d="M82 108 C86 88 94 70 106 52" {...INK_LINE} stroke={P.cream} strokeOpacity="0.32" strokeWidth="4" />
      {/* shade pattern dots */}
      {[
        [124, 74],
        [140, 84],
        [152, 102],
        [112, 96],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={P.cream} opacity="0.6" />
      ))}
      {/* bulb peeking */}
      <ellipse cx="110" cy="128" rx="26" ry="7" fill={P.butter} />
      {/* little sparkle */}
      <path d="M176 40 L179 50 L189 53 L179 56 L176 66 L173 56 L163 53 L173 50 Z" fill={P.butterDeep} />
    </svg>
  );
}

/* ─── Oak laptop stand with laptop ─────────────────────────────────────────── */
export function EditorialStand({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 290 220"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* stand legs / sled */}
      <path d="M64 148 C72 168 80 186 92 204 L118 198 C106 180 98 162 92 142 Z" fill={P.oak} />
      <path d="M214 134 C222 154 230 174 236 194 L262 186 C254 166 246 146 240 124 Z" fill={P.oak} />
      <path d="M82 196 L246 178 L250 190 L86 208 Z" fill={P.oakDeep} />
      <path d="M86 208 L250 190" {...INK_LINE} stroke={P.ink} strokeOpacity="0.4" strokeWidth="2" />
      {/* wood grain */}
      <path d="M80 162 C84 172 88 182 94 190" {...INK_LINE} stroke={P.oakDeep} strokeWidth="2" strokeOpacity="0.7" />
      <path d="M226 148 C230 158 234 168 238 178" {...INK_LINE} stroke={P.oakDeep} strokeWidth="2" strokeOpacity="0.7" />
      {/* stand platform */}
      <path
        d="M48 128 L228 108 L244 136 L64 158 Z"
        fill={P.oak}
        stroke={P.ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M64 152 L238 132" {...INK_LINE} stroke={P.oakDeep} strokeWidth="2.2" />
      <path d="M76 138 C94 138 108 134 124 132" {...INK_LINE} stroke={P.oakDeep} strokeWidth="1.8" strokeOpacity="0.75" />
      <path d="M150 128 C168 126 186 124 204 120" {...INK_LINE} stroke={P.oakDeep} strokeWidth="1.8" strokeOpacity="0.75" />
      {/* laptop screen */}
      <g transform="rotate(-4 140 95)">
        <rect x="74" y="22" width="150" height="100" rx="10" fill={P.cobalt} stroke={P.ink} strokeWidth="2.6" />
        <rect x="84" y="32" width="130" height="80" rx="5" fill={P.cobaltDeep} />
        <rect x="96" y="46" width="70" height="8" rx="4" fill={P.cream} opacity="0.9" />
        <rect x="96" y="62" width="98" height="6" rx="3" fill={P.cream} opacity="0.55" />
        <rect x="96" y="74" width="84" height="6" rx="3" fill={P.cream} opacity="0.4" />
        <path d="M186 46 L192 52 L202 38" fill="none" stroke={P.butter} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="149" cy="118" r="2.6" fill={P.cobaltSoft} />
      </g>
      {/* keyboard deck */}
      <path
        d="M60 156 L238 134 L266 158 L84 184 Z"
        fill={P.cream}
        stroke={P.ink}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M84 184 L266 158 L260 168 L88 194 Z"
        fill={P.paperDeep}
        stroke={P.ink}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* keys */}
      {[0, 1, 2].map((row) => (
        <path
          key={row}
          d={`M ${100 - row * 6} ${160 + row * 8} L ${234 - row * 8} ${141 + row * 8}`}
          {...INK_LINE}
          stroke={P.ink}
          strokeDasharray="10 6"
          strokeWidth="4"
          strokeOpacity="0.45"
        />
      ))}
      {/* trackpad */}
      <path d="M150 165 L198 159 L204 166 L156 172 Z" fill="none" stroke={P.ink} strokeWidth="1.6" strokeOpacity="0.45" />
      {/* sparkle */}
      <path d="M36 46 L39 56 L49 59 L39 62 L36 72 L33 62 L23 59 L33 56 Z" fill={P.coral} />
    </svg>
  );
}

/* ─── Shopping bag ─────────────────────────────────────────────────────────── */
export function EditorialBag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 240"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* bag body */}
      <path
        d="M34 82 C34 70 46 62 60 62 L160 62 C174 62 186 72 186 84 L204 218 C206 228 198 236 188 236 L32 236 C22 236 14 228 16 218 Z"
        fill={P.butter}
      />
      <path d="M34 88 C74 96 146 96 186 88" {...INK_LINE} stroke={P.butterDeep} strokeWidth="2.4" />
      <path d="M28 206 C72 216 148 216 192 206" {...INK_LINE} stroke={P.butterDeep} strokeOpacity="0.4" strokeWidth="2" />
      {/* folded side shadow */}
      <path d="M150 70 L176 76 L184 226 L158 232 Z" fill={P.butterDeep} opacity="0.35" />
      {/* receipt peeking out */}
      <g transform="rotate(-7 110 62)">
        <path d="M78 18 L138 18 L138 66 L128 60 L118 66 L108 60 L98 66 L88 60 L78 66 Z" fill={P.cream} stroke={P.ink} strokeWidth="2" />
        <path d="M90 32 L124 32 M90 42 L116 42 M90 52 L106 52" {...INK_LINE} strokeWidth="2" strokeOpacity="0.5" />
        <circle cx="124" cy="52" r="6" fill={P.green} />
      </g>
      {/* handles */}
      <path d="M70 66 C70 34 88 14 110 14 C132 14 150 34 150 66" fill="none" stroke={P.coral} strokeWidth="11" strokeLinecap="round" />
      <path d="M70 66 C70 34 88 14 110 14 C132 14 150 34 150 66" {...INK_LINE} stroke={P.coralDeep} strokeWidth="2" strokeOpacity="0.5" />
      <circle cx="68" cy="66" r="6" fill={P.coralDeep} />
      <circle cx="152" cy="66" r="6" fill={P.coralDeep} />
      {/* star print */}
      <g transform="translate(102 150)">
        <path
          d="M0 -36 L11 -12 L37 -10 L17 7 L24 33 L0 19 L-24 33 L-17 7 L-37 -10 L-11 -12 Z"
          fill={P.coral}
        />
        <circle r="8" fill={P.cream} />
      </g>
      {/* sparkle */}
      <path d="M170 120 L174 132 L186 136 L174 140 L170 152 L166 140 L154 136 L166 132 Z" fill={P.cream} opacity="0.75" />
    </svg>
  );
}

/* ─── Receipt ──────────────────────────────────────────────────────────────── */
export function EditorialReceipt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 190 250"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      <path
        d="M24 12 L166 12 L166 226 L150 216 L134 226 L118 216 L102 226 L86 216 L70 226 L54 216 L38 226 L24 216 Z"
        fill={P.cream}
        stroke={P.ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text x="44" y="44" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="0.14em" fill={P.ink}>
        MERCANT
      </text>
      <text x="44" y="60" fontFamily="var(--font-geist-mono), monospace" fontSize="8" letterSpacing="0.1em" fill={P.ink} fillOpacity="0.55">
        RECEIPT · THREAD
      </text>
      <path d="M40 74 L150 74" {...INK_LINE} strokeDasharray="3 5" strokeWidth="1.8" strokeOpacity="0.4" />
      <path d="M44 92 L128 92 M44 108 L112 108 M44 124 L144 124" {...INK_LINE} strokeWidth="3" strokeOpacity="0.32" />
      <path d="M44 148 L94 148 M44 164 L86 164" {...INK_LINE} strokeWidth="3" strokeOpacity="0.2" />
      <g transform="translate(118 176) rotate(-10)">
        <circle r="27" fill="none" stroke={P.green} strokeWidth="3" strokeDasharray="5 4" />
        <path d="M-10 0 L-2 8 L12 -8" fill="none" stroke={P.green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* ─── Decorative marks ─────────────────────────────────────────────────────── */
export function EditorialSpark({
  color = P.coral,
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" style={{ width: "100%", height: "auto", display: "block" }}>
      <path d="M20 2 L24 15 L37 10 L27 20 L38 28 L25 26 L20 38 L15 26 L2 30 L12 20 L3 10 L16 15 Z" fill={color} />
    </svg>
  );
}

export function EditorialFlower({
  color = P.coral,
  center = P.butter,
  className = "",
}: {
  color?: string;
  center?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" style={{ width: "100%", height: "auto", display: "block" }}>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse key={deg} cx="40" cy="21" rx="13" ry="19" fill={color} transform={`rotate(${deg} 40 40)`} />
      ))}
      <circle cx="40" cy="40" r="13" fill={center} />
    </svg>
  );
}

export function EditorialSprig({
  color = P.mint,
  vein = P.mintDeep,
  className = "",
}: {
  color?: string;
  vein?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true" style={{ width: "100%", height: "auto", display: "block" }}>
      <path d="M50 136 C46 96 52 58 62 18" fill="none" stroke={vein} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M52 112 C34 106 22 92 20 76 C36 82 48 94 52 108 Z" fill={color} />
      <path d="M55 92 C70 86 80 72 82 56 C68 62 58 74 55 88 Z" fill={color} />
      <path d="M56 66 C40 60 30 48 28 34 C42 38 52 50 56 62 Z" fill={color} />
      <path d="M60 42 C70 38 78 28 80 16 C68 20 62 30 60 40 Z" fill={color} />
    </svg>
  );
}

/* ─── Display table (foreground plinth for the desk set) ───────────────────── */
export function EditorialTable({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 130"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible", width: "100%", height: "auto", display: "block" }}
    >
      {/* pedestal */}
      <path d="M176 42 L204 42 L208 108 L172 108 Z" fill={P.butterDeep} />
      <path d="M182 46 L188 46 L188 104 L180 104 Z" fill={P.butter} opacity="0.55" />
      {/* pedestal star */}
      <path
        d="M190 62 L194.2 72.6 L205.6 73.2 L196.8 80.4 L199.6 91.4 L190 85.2 L180.4 91.4 L183.2 80.4 L174.4 73.2 L185.8 72.6 Z"
        fill={P.cream}
      />
      {/* base */}
      <ellipse cx="190" cy="112" rx="74" ry="14" fill={P.butterDeep} />
      <ellipse cx="190" cy="106" rx="74" ry="13" fill={P.butter} />
      <path d="M128 106 C150 112 230 112 252 106" {...INK_LINE} stroke={P.butterDeep} strokeOpacity="0.55" strokeWidth="2" />
      {/* tabletop */}
      <ellipse cx="190" cy="34" rx="178" ry="30" fill={P.butterDeep} />
      <ellipse cx="190" cy="28" rx="178" ry="30" fill={P.butter} />
      <ellipse cx="190" cy="25" rx="160" ry="23" fill={P.butterSoft} />
      {/* edge highlight + grain */}
      <path d="M28 38 C70 54 310 54 352 38" {...INK_LINE} stroke={P.cream} strokeOpacity="0.55" strokeWidth="4" />
      <path d="M64 26 C104 17 168 13 218 15" {...INK_LINE} stroke={P.cream} strokeOpacity="0.7" strokeWidth="3" />
    </svg>
  );
}
