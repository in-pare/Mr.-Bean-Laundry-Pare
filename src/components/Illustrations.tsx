export function HeroWashingIllustration() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto select-none">
      <svg
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        role="img"
        aria-label="Ilustrasi mesin cuci biru segar minimalis Mr. Bean Laundry"
      >
        <defs>
          <clipPath id="heroDrumClip">
            <circle cx="228" cy="272" r="56" />
          </clipPath>
        </defs>

        {/* Soft architectural sky arch backdrop */}
        <path
          d="M68 378V202C68 105.902 145.902 28 242 28C338.098 28 416 105.902 416 202V378H68Z"
          fill="#EAF6FE"
        />
        <ellipse cx="242" cy="382" rx="188" ry="14" fill="#CBE7F8" />

        {/* Subtle botanical leaf stem */}
        <g transform="translate(96 106)">
          <g className="anim-sway-shirt">
            <path
              d="M0 0C10 0 20 10 20 22C8 22 0 12 0 0Z"
              fill="#7DD3FC"
            />
            <path
              d="M20 22C20 8 32 -2 44 -2C44 10 32 22 20 22Z"
              fill="#00AEEF"
              opacity="0.72"
            />
            <path
              d="M20 22V56"
              stroke="#0369A1"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        </g>

        {/* Gentle floating bubbles matching logo soap bubbles */}
        <g className="anim-bubble-a">
          <circle cx="106" cy="188" r="15" fill="#FFFFFF" fillOpacity="0.94" />
          <circle cx="106" cy="188" r="15" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="101" cy="183" r="4" fill="#DCF0FC" />
        </g>
        <g className="anim-bubble-b">
          <circle cx="384" cy="142" r="19" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="384" cy="142" r="19" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="377" cy="135" r="5" fill="#DCF0FC" />
        </g>
        <g className="anim-bubble-c">
          <circle cx="348" cy="88" r="10" fill="#FFFFFF" />
          <circle cx="348" cy="88" r="10" stroke="#7DD3FC" strokeWidth="1.8" />
          <circle cx="345" cy="85" r="2.5" fill="#DCF0FC" />
        </g>
        <g className="anim-bubble-b">
          <circle cx="164" cy="78" r="8" fill="#BAE6FD" />
        </g>
        <g className="anim-bubble-a">
          <circle cx="404" cy="216" r="9" fill="#FFFFFF" />
          <circle cx="404" cy="216" r="9" stroke="#7DD3FC" strokeWidth="1.8" />
        </g>

        {/* Folded clean laundry stack sitting steadily on top of machine */}
        <g>
          <rect
            x="166"
            y="108"
            width="92"
            height="22"
            rx="11"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="2"
            strokeOpacity="0.3"
          />
          <rect
            x="176"
            y="88"
            width="76"
            height="22"
            rx="11"
            fill="#FFFFFF"
            stroke="#CCE6F6"
            strokeWidth="2"
          />
          <rect x="188" y="72" width="54" height="18" rx="9" fill="#00AEEF" />
          <path d="M210 72H220V82L215 79L210 82V72Z" fill="#EAF6FE" />
        </g>

        {/* Main Washing Machine Body */}
        <rect
          x="130"
          y="130"
          width="196"
          height="248"
          rx="28"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="4"
        />
        {/* Top control panel */}
        <path
          d="M132 158C132 143.641 143.641 132 158 132H298C312.359 132 324 143.641 324 158V182H132V158Z"
          fill="#EAF6FE"
        />
        <line x1="132" y1="182" x2="324" y2="182" stroke="#0F172A" strokeWidth="3" />

        {/* Detergent drawer */}
        <rect
          x="152"
          y="148"
          width="56"
          height="20"
          rx="7"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.2"
        />
        <rect x="166" y="156" width="28" height="4" rx="2" fill="#00AEEF" />

        {/* Dial knob */}
        <circle cx="238" cy="157" r="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <line
          x1="238"
          y1="157"
          x2="244"
          y2="151"
          stroke="#00AEEF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Control buttons */}
        <circle cx="274" cy="157" r="5" fill="#00AEEF" />
        <circle cx="294" cy="157" r="5" fill="#0F172A" />

        {/* Feet */}
        <rect x="150" y="376" width="28" height="9" rx="4.5" fill="#0F172A" />
        <rect x="278" y="376" width="28" height="9" rx="4.5" fill="#0F172A" />

        {/* Drum Outer Ring — echoes the iconic bold black ring of Mr. Bean Laundry logo */}
        <circle cx="228" cy="272" r="76" fill="#0F172A" />
        <circle cx="228" cy="272" r="61" fill="#FFFFFF" stroke="#00AEEF" strokeWidth="3" />

        {/* Fixed Circular Clip Window — drum ribs rotate strictly on center (228, 272) */}
        <g clipPath="url(#heroDrumClip)">
          <circle cx="228" cy="272" r="56" fill="#F8FCFF" />

          {/* Perfectly centered rotating inner drum blades & suds */}
          <g className="anim-drum-spin">
            <circle cx="228" cy="272" r="46" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="6 6" />
            <path
              d="M228 220C234 220 237 232 232 246C228 256 220 246 220 234C220 225 223 220 228 220Z"
              fill="#D6EEFC"
            />
            <path
              d="M273 298C270 303 258 300 249 289C242 281 254 274 264 280C272 285 276 292 273 298Z"
              fill="#D6EEFC"
            />
            <path
              d="M183 298C180 292 184 285 192 280C202 274 214 281 207 289C198 300 186 303 183 298Z"
              fill="#D6EEFC"
            />
            <circle cx="228" cy="238" r="6" fill="#FFFFFF" />
            <circle cx="257" cy="289" r="6" fill="#FFFFFF" />
            <circle cx="199" cy="289" r="6" fill="#FFFFFF" />
          </g>

          {/* Calm horizontal soapy water sloshing gently left-right */}
          <g className="anim-water-a">
            <path
              d="M140 288C164 278 188 296 212 286C236 276 260 294 284 284C302 277 316 286 326 288V340H140V288Z"
              fill="#38BDF8"
              fillOpacity="0.65"
            />
          </g>
          <g className="anim-water-b">
            <path
              d="M138 300C166 292 192 308 220 298C248 288 274 306 302 296C316 291 324 298 330 300V344H138V300Z"
              fill="#00AEEF"
              fillOpacity="0.72"
            />
          </g>

          <circle cx="228" cy="272" r="10" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Glass reflection shine */}
        <path
          d="M188 242C195 231 206 224 218 222"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.92"
        />

        {/* Door handle (black matching logo latch) */}
        <rect x="288" y="254" width="14" height="36" rx="7" fill="#0F172A" />

        {/* Cute Laundry Basket on the right */}
        <g>
          <path
            d="M326 300C324 282 340 272 356 280C366 266 392 270 398 288C410 288 416 298 414 308H326V300Z"
            fill="#BAE6FD"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          <path
            d="M352 292C360 280 378 278 388 294"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M318 306H420L408 372C406.5 378 401.5 382 395 382H343C336.5 382 331.5 378 330 372L318 306Z"
            fill="#0284C7"
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <rect
            x="311"
            y="298"
            width="116"
            height="14"
            rx="7"
            fill="#00AEEF"
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <rect x="336" y="324" width="12" height="40" rx="6" fill="#EAF6FE" fillOpacity="0.9" />
          <rect x="363" y="324" width="12" height="40" rx="6" fill="#EAF6FE" fillOpacity="0.9" />
          <rect x="390" y="324" width="12" height="40" rx="6" fill="#EAF6FE" fillOpacity="0.9" />
        </g>

        {/* Little detergent bottle on left */}
        <g>
          <rect
            x="78"
            y="302"
            width="44"
            height="80"
            rx="14"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <rect x="88" y="286" width="24" height="18" rx="6" fill="#00AEEF" stroke="#0F172A" strokeWidth="2" />
          <rect x="88" y="326" width="24" height="28" rx="6" fill="#EAF6FE" />
          <circle cx="100" cy="340" r="6" fill="#00AEEF" />
        </g>
      </svg>
    </div>
  );
}

export function DropOffIllustration() {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[240px] h-auto block"
      role="img"
      aria-label="Ilustrasi antar dan ambil langsung di rumah laundry"
    >
      <ellipse cx="130" cy="158" rx="108" ry="10" fill="#CBE7F8" />
      <rect
        x="48"
        y="62"
        width="164"
        height="92"
        rx="12"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      {/* Cute striped awning */}
      <path d="M36 68L50 38H210L224 68H36Z" fill="#00AEEF" />
      <path d="M74 38H100L96 68H66L74 38Z" fill="#F6FBFF" />
      <path d="M120 38H146L146 68H116L120 38Z" fill="#F6FBFF" />
      <path d="M166 38H190L198 68H168L166 38Z" fill="#F6FBFF" />
      <circle cx="52" cy="68" r="10" fill="#00AEEF" />
      <circle cx="80" cy="68" r="10" fill="#F6FBFF" />
      <circle cx="108" cy="68" r="10" fill="#00AEEF" />
      <circle cx="134" cy="68" r="10" fill="#F6FBFF" />
      <circle cx="160" cy="68" r="10" fill="#00AEEF" />
      <circle cx="186" cy="68" r="10" fill="#F6FBFF" />
      <circle cx="210" cy="68" r="10" fill="#00AEEF" />
      {/* Door */}
      <rect x="102" y="92" width="56" height="62" rx="8" fill="#EAF6FE" stroke="#0F172A" strokeWidth="2" />
      <circle cx="146" cy="124" r="3.5" fill="#0369A1" />
      {/* Laundry bag sitting on doorstep */}
      <g>
        <path
          d="M162 126H196L192 154H166L162 126Z"
          fill="#38BDF8"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <path d="M170 126C170 118 188 118 188 126" stroke="#0F172A" strokeWidth="2.5" />
      </g>
      {/* Gentle bobbing location pin */}
      <g transform="translate(66 96)">
        <g className="anim-float-slow">
          <path
            d="M14 0C6.268 0 0 6.268 0 14C0 24.5 14 38 14 38C14 38 28 24.5 28 14C28 6.268 21.732 0 14 0Z"
            fill="#0369A1"
          />
          <circle cx="14" cy="14" r="5.5" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
}

export function WeatherLineIllustration() {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[240px] h-auto block"
      role="img"
      aria-label="Ilustrasi jemuran pakaian dengan matahari dan awan"
    >
      {/* Warm friendly sun */}
      <g transform="translate(178 16)">
        <circle cx="28" cy="28" r="22" fill="#FDE68A" />
        <circle cx="28" cy="28" r="15" fill="#FBBF24" />
      </g>
      {/* Drifting soft cloud */}
      <g className="anim-drift-cloud">
        <path
          d="M42 66C30 66 22 58 22 48C22 39 29 32 38 31C42 20 53 14 64 14C78 14 90 25 91 39C99 40 106 46 106 54C106 61 100 66 92 66H42Z"
          fill="#FFFFFF"
          stroke="#9BD4F5"
          strokeWidth="2.5"
        />
      </g>
      {/* Poles & clothesline */}
      <line x1="22" y1="84" x2="22" y2="164" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <line x1="238" y1="84" x2="238" y2="164" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 92Q130 112 238 92" stroke="#64748B" strokeWidth="2.5" />

      {/* Hanging Shirt 1 */}
      <g transform="translate(56 97)">
        <g className="anim-sway-shirt">
          <rect x="10" y="-4" width="6" height="11" rx="2" fill="#0F172A" />
          <rect x="34" y="-4" width="6" height="11" rx="2" fill="#0F172A" />
          <path
            d="M8 6L0 18L10 24V56H40V24L50 18L42 6H31C30 11 20 11 19 6H8Z"
            fill="#38BDF8"
            stroke="#0F172A"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* Hanging Towel 2 */}
      <g transform="translate(118 102)">
        <g className="anim-sway-shirt-b">
          <rect x="8" y="-4" width="6" height="10" rx="2" fill="#0F172A" />
          <rect x="30" y="-4" width="6" height="10" rx="2" fill="#0F172A" />
          <rect
            x="4"
            y="4"
            width="36"
            height="50"
            rx="6"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          <line x1="10" y1="42" x2="34" y2="42" stroke="#00AEEF" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* Hanging Shirt 3 */}
      <g transform="translate(174 96)">
        <g className="anim-sway-shirt">
          <rect x="10" y="-4" width="6" height="11" rx="2" fill="#0F172A" />
          <rect x="30" y="-4" width="6" height="11" rx="2" fill="#0F172A" />
          <path
            d="M6 6L-1 16L8 21V52H38V21L47 16L40 6H30C29 10 17 10 16 6H6Z"
            fill="#D6EEFC"
            stroke="#0F172A"
            strokeWidth="2"
          />
        </g>
      </g>
    </svg>
  );
}

export function FaqGuideIllustration() {
  return (
    <svg
      viewBox="0 0 220 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[160px] sm:max-w-[180px] h-auto block"
      role="img"
      aria-label="Ilustrasi panduan dan pertanyaan umum Mr. Bean Laundry Pare"
    >
      <circle cx="110" cy="86" r="72" fill="#DCF0FC" />
      <g className="anim-float-slow">
        <rect
          x="44"
          y="32"
          width="114"
          height="98"
          rx="18"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.5"
        />
        <circle cx="72" cy="60" r="7" fill="#00AEEF" />
        <rect x="86" y="55" width="54" height="9" rx="4.5" fill="#CCE6F6" />
        <circle cx="72" cy="86" r="7" fill="#7DD3FC" />
        <rect x="86" y="81" width="46" height="9" rx="4.5" fill="#CCE6F6" />
        <circle cx="72" cy="110" r="6" fill="#BAE6FD" />
        <rect x="86" y="106" width="38" height="8" rx="4" fill="#E0F2FE" />
      </g>
      <circle cx="158" cy="118" r="24" fill="#0369A1" stroke="#FFFFFF" strokeWidth="4" />
      <text
        x="158"
        y="126"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ?
      </text>
    </svg>
  );
}
