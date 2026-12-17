"use client";

export function VinylSketchSVG() {
  const ink = "#121213";
  const paper = "#ECEEF1";

  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-contain"
      aria-label="Isometric line drawing of a vinyl turntable, record sleeve, and espresso cup"
    >
      {/* Clean isometric tabletop matching the other experience sketches */}
      <g
        stroke={ink}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Table leg hint */}
        <path d="M 206 254 L 206 278" />
        <path d="M 220 251 L 220 276" />

        {/* Tabletop thickness edge */}
        <path
          d="M 74 180 L 74 190 Q 74 196 80 199 L 204 257 Q 212 260 220 256 L 330 191 Q 336 187 336 181 L 336 172"
          fill={paper}
        />
        {/* Tabletop top surface */}
        <path
          d="M 80 174 L 204 114 Q 212 110 220 114 L 330 166 Q 338 170 330 176 L 220 242 Q 212 246 204 242 L 80 184 Q 72 180 80 174 Z"
          fill={paper}
        />
        {/* Vertical bevel crease at front corner */}
        <path d="M 212 244 L 212 257" strokeOpacity="0.65" />

        {/* Leaning LP Record Sleeve behind turntable */}
        <g>
          {/* Peeking vinyl disc behind sleeve */}
          <ellipse
            cx="188"
            cy="104"
            rx="26"
            ry="34"
            transform="rotate(-12 188 104)"
            fill={paper}
          />
          <ellipse
            cx="188"
            cy="104"
            rx="18"
            ry="24"
            transform="rotate(-12 188 104)"
            strokeOpacity="0.45"
          />
          <ellipse
            cx="188"
            cy="104"
            rx="7"
            ry="9.5"
            transform="rotate(-12 188 104)"
          />

          {/* Record jacket front & spine */}
          <path
            d="M 110 156 L 110 86 L 182 54 L 182 124 Z"
            fill={paper}
          />
          <path d="M 110 86 L 105 84 L 105 153 L 110 156" fill={paper} />
          <path d="M 105 84 L 177 52 L 182 54" />
          {/* Minimalist sleeve artwork */}
          <ellipse
            cx="146"
            cy="104"
            rx="14"
            ry="18"
            transform="rotate(-18 146 104)"
            strokeOpacity="0.55"
          />
          <path d="M 124 134 L 168 114" strokeOpacity="0.5" />
          <path d="M 124 140 L 152 128" strokeOpacity="0.35" />
        </g>

        {/* Isometric Vintage Turntable */}
        <g>
          {/* Tiny isolation feet */}
          <path d="M 134 190 L 134 194 M 204 222 L 204 226 M 266 184 L 266 188" />

          {/* Plinth lower body (occludes tabletop behind it) */}
          <path
            d="M 124 166 L 124 182 Q 124 186 128 188 L 198 220 Q 204 223 210 220 L 270 184 Q 274 181 274 177 L 274 161 Z"
            fill={paper}
          />
          {/* Plinth top deck */}
          <path
            d="M 128 158 L 188 124 Q 194 121 200 124 L 270 156 Q 276 159 270 164 L 210 200 Q 204 203 198 200 L 128 168 Q 122 165 128 158 Z"
            fill={paper}
          />
          {/* Front plinth crease & brushed trim line */}
          <path d="M 204 202 L 204 221" strokeOpacity="0.6" />
          <path d="M 124 173 L 204 210 L 274 168" strokeOpacity="0.38" />

          {/* Strobe power button & pitch slider on front-left */}
          <ellipse cx="144" cy="164" rx="4.5" ry="2.6" />
          <path d="M 184 186 L 200 177" strokeOpacity="0.7" />
          <circle cx="192" cy="181.5" r="1.6" fill={ink} />

          {/* Platter stepped rim */}
          <ellipse cx="187" cy="161" rx="42" ry="22.5" fill={paper} />
          <ellipse cx="187" cy="157" rx="42" ry="22.5" fill={paper} />

          {/* Vinyl LP grooves */}
          <ellipse cx="187" cy="157" rx="35" ry="18.6" strokeOpacity="0.45" />
          <ellipse cx="187" cy="157" rx="28" ry="14.9" strokeOpacity="0.35" />
          <ellipse cx="187" cy="157" rx="21" ry="11.2" strokeOpacity="0.4" />
          {/* Center LP label */}
          <ellipse cx="187" cy="157" rx="12.5" ry="6.7" fill={paper} />
          <ellipse cx="187" cy="157" rx="2.4" ry="1.4" fill={ink} />

          {/* Tonearm gimbal base & counterweight */}
          <ellipse cx="236" cy="154" rx="9" ry="5" fill={paper} />
          <ellipse cx="236" cy="150" rx="6" ry="3.4" fill={paper} />
          <path d="M 244 146 L 249 144" />
          {/* S-curved tonearm reaching onto vinyl */}
          <path d="M 235 149 C 228 156, 226 164, 214 168 L 204 171" />
          {/* Angled cartridge headshell */}
          <path d="M 206 169 L 198 173 L 201 176 L 209 172 Z" fill={paper} />

          {/* Rotary speed dial */}
          <ellipse cx="248" cy="167" rx="4.5" ry="2.6" fill={paper} />
        </g>

        {/* Espresso cup & saucer at right foreground */}
        <g>
          <ellipse cx="276" cy="192" rx="18" ry="9.5" fill={paper} />
          <path
            d="M 263 175 C 263 188, 268 193, 276 193 C 284 193, 289 188, 289 175 Z"
            fill={paper}
          />
          <ellipse cx="276" cy="175" rx="13" ry="6" fill={paper} />
          <ellipse cx="276" cy="175.5" rx="9.5" ry="3.8" strokeOpacity="0.55" />
          {/* Cup handle */}
          <path d="M 289 178 C 296 177, 296 186, 287 187" />
          {/* Rising steam wisps */}
          <path
            d="M 272 165 C 270 158, 276 154, 274 147"
            strokeOpacity="0.55"
          />
          <path
            d="M 280 163 C 283 157, 278 152, 281 146"
            strokeOpacity="0.45"
          />
        </g>

        {/* Continuous delicate ink thread connecting objects to table edge */}
        <path
          d="M 105 162 C 94 166, 98 176, 114 176 L 124 176 M 274 182 C 284 188, 298 198, 314 188 L 326 180"
          strokeOpacity="0.7"
        />
      </g>
    </svg>
  );
}
