import { useState } from 'react';
import type { Product, VesselTone, VesselType } from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
  eager?: boolean;
}

const TONE_PALETTES: Record<
  VesselTone,
  {
    backdropTop: string;
    backdropBottom: string;
    vesselMain: string;
    vesselDark: string;
    vesselHighlight: string;
    capFill: string;
    capAccent: string;
    plinthTop: string;
    plinthFront: string;
  }
> = {
  amber: {
    backdropTop: '#EFE7DA',
    backdropBottom: '#E3D6C3',
    vesselMain: '#6A3D1C',
    vesselDark: '#3E200B',
    vesselHighlight: '#B0723C',
    capFill: '#24201B',
    capAccent: '#3C352E',
    plinthTop: '#EDE4D5',
    plinthFront: '#D6C7B2',
  },
  frosted: {
    backdropTop: '#F0EAE0',
    backdropBottom: '#E4DACB',
    vesselMain: '#DDD2C0',
    vesselDark: '#B9AA93',
    vesselHighlight: '#F7F2E9',
    capFill: '#8E734C',
    capAccent: '#B5986D',
    plinthTop: '#EFE7DB',
    plinthFront: '#D8CBB7',
  },
  olive: {
    backdropTop: '#ECE7DC',
    backdropBottom: '#DFD7C6',
    vesselMain: '#47533E',
    vesselDark: '#2D3626',
    vesselHighlight: '#76846A',
    capFill: '#27231E',
    capAccent: '#423B32',
    plinthTop: '#ECE3D4',
    plinthFront: '#D4C7B2',
  },
  clay: {
    backdropTop: '#F1E8DD',
    backdropBottom: '#E5D6C5',
    vesselMain: '#9D7B61',
    vesselDark: '#6C4F3B',
    vesselHighlight: '#C9AA90',
    capFill: '#43382E',
    capAccent: '#5E4F42',
    plinthTop: '#EFE5D8',
    plinthFront: '#D9C9B6',
  },
  espresso: {
    backdropTop: '#ECE4D8',
    backdropBottom: '#DFD2C0',
    vesselMain: '#4A3628',
    vesselDark: '#2B1D14',
    vesselHighlight: '#7C5D47',
    capFill: '#9B7F56',
    capAccent: '#BFA47A',
    plinthTop: '#EDE3D4',
    plinthFront: '#D4C4AE',
  },
};

function renderVesselShape(
  vesselType: VesselType,
  uid: string,
  palette: (typeof TONE_PALETTES)[VesselTone],
  productName: string,
  size: string
) {
  const shortTitle = productName.length > 22 ? productName.replace(' & ', ' &\n') : productName;
  const titleLines = shortTitle.includes('\n')
    ? shortTitle.split('\n')
    : productName.split(' ').length >= 3
      ? [
          productName.split(' ').slice(0, 2).join(' '),
          productName.split(' ').slice(2).join(' '),
        ]
      : [productName];

  switch (vesselType) {
    case 'dropper':
      return (
        <g>
          {/* Pipette bulb & collar */}
          <path
            d="M192 64 C192 52 208 52 208 64 L209 86 L191 86 Z"
            fill={palette.capFill}
          />
          <rect x="184" y="84" width="32" height="17" rx="2" fill={palette.capFill} />
          <line x1="188" y1="87" x2="188" y2="98" stroke={palette.capAccent} strokeWidth="1" />
          <line x1="194" y1="87" x2="194" y2="98" stroke={palette.capAccent} strokeWidth="1" />
          <line x1="200" y1="87" x2="200" y2="98" stroke={palette.capAccent} strokeWidth="1" />
          <line x1="206" y1="87" x2="206" y2="98" stroke={palette.capAccent} strokeWidth="1" />
          <line x1="212" y1="87" x2="212" y2="98" stroke={palette.capAccent} strokeWidth="1" />
          {/* Bottle body */}
          <path
            d="M188 101 L212 101 L212 110 C226 116 232 128 232 142 L232 222 C232 229 226 234 218 234 L182 234 C174 234 168 229 168 222 L168 142 C168 128 174 116 188 110 Z"
            fill={`url(#glass-${uid})`}
          />
          {/* Specular reflection */}
          <rect x="176" y="130" width="6" height="94" rx="3" fill={palette.vesselHighlight} opacity="0.26" />
          {/* Cotton paper label */}
          <rect x="170" y="146" width="60" height="68" fill="#F6F1E7" />
          <text x="200" y="167" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="12" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={184 + idx * 9}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="6"
              letterSpacing="0.8"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="207" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.5" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'wide-jar':
    case 'jar':
      return (
        <g>
          {/* Wide wooden/bronze lid */}
          <rect x="148" y="108" width="104" height="24" rx="5" fill={palette.capFill} />
          <rect x="154" y="112" width="38" height="4" rx="2" fill={palette.capAccent} opacity="0.45" />
          {/* Glass jar body */}
          <rect
            x="150"
            y="132"
            width="100"
            height="102"
            rx="10"
            fill={`url(#glass-${uid})`}
          />
          <rect x="158" y="138" width="8" height="86" rx="4" fill={palette.vesselHighlight} opacity="0.28" />
          {/* Label */}
          <rect x="163" y="149" width="74" height="68" fill="#F6F1E7" />
          <text x="200" y="170" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" letterSpacing="2.2" fill="#2A241E">
            ZURÉA
          </text>
          <line x1="184" y1="177" x2="216" y2="177" stroke="#C9B99F" strokeWidth="0.8" />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={190 + idx * 9.5}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="6.2"
              letterSpacing="0.7"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="211" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.8" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'balm-jar':
      return (
        <g>
          {/* Compact apothecary balm jar */}
          <rect x="158" y="136" width="84" height="19" rx="4" fill={palette.capFill} />
          <rect x="160" y="155" width="80" height="79" rx="9" fill={`url(#glass-${uid})`} />
          <rect x="168" y="160" width="7" height="66" rx="3.5" fill={palette.vesselHighlight} opacity="0.25" />
          <rect x="171" y="169" width="58" height="52" fill="#F6F1E7" />
          <text x="200" y="186" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={199 + idx * 8.5}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.6"
              letterSpacing="0.6"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="216" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.2" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'tall-gel':
    case 'bottle':
      return (
        <g>
          <rect x="184" y="66" width="32" height="24" rx="2.5" fill={palette.capFill} />
          <path
            d="M188 90 L212 90 L212 100 C226 106 232 117 232 130 L232 224 C232 230 227 234 220 234 L180 234 C173 234 168 230 168 224 L168 130 C168 117 174 106 188 100 Z"
            fill={`url(#glass-${uid})`}
          />
          <rect x="176" y="118" width="6" height="106" rx="3" fill={palette.vesselHighlight} opacity="0.26" />
          <rect x="170" y="134" width="60" height="78" fill="#F6F1E7" />
          <text x="200" y="156" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="12.5" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          <line x1="186" y1="163" x2="214" y2="163" stroke="#C9B99F" strokeWidth="0.7" />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={178 + idx * 9}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.8"
              letterSpacing="0.7"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="203" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.5" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'mist':
      return (
        <g>
          {/* Atomizer spray head */}
          <rect x="190" y="64" width="20" height="16" rx="2" fill={palette.capFill} />
          <circle cx="204" cy="71" r="2" fill="#F6F1E7" opacity="0.7" />
          <rect x="185" y="80" width="30" height="12" rx="1.5" fill={palette.capAccent} />
          <path
            d="M188 92 L212 92 L212 99 C224 104 229 114 229 126 L229 224 C229 230 224 234 218 234 L182 234 C176 234 171 230 171 224 L171 126 C171 114 176 104 188 99 Z"
            fill={`url(#glass-${uid})`}
          />
          <rect x="178" y="114" width="5" height="110" rx="2.5" fill={palette.vesselHighlight} opacity="0.28" />
          <rect x="173" y="132" width="54" height="78" fill="#F6F1E7" />
          <text x="200" y="154" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={173 + idx * 9}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.6"
              letterSpacing="0.7"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="201" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'tube':
      return (
        <g>
          {/* Apothecary aluminum hand cream tube standing on cap */}
          <path
            d="M166 76 L234 76 L225 204 C224 210 219 214 212 214 L188 214 C181 214 176 210 175 204 Z"
            fill={`url(#glass-${uid})`}
          />
          {/* Crimped top */}
          <rect x="166" y="70" width="68" height="8" rx="1" fill={palette.vesselDark} opacity="0.55" />
          <line x1="168" y1="74" x2="232" y2="74" stroke="#F6F1E7" strokeWidth="0.8" opacity="0.6" />
          {/* Octagonal cap */}
          <rect x="188" y="214" width="24" height="20" rx="2" fill={palette.capFill} />
          {/* Label imprint */}
          <rect x="174" y="106" width="52" height="76" fill="#F6F1E7" opacity="0.92" />
          <text x="200" y="128" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          <line x1="186" y1="135" x2="214" y2="135" stroke="#C9B99F" strokeWidth="0.7" />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={150 + idx * 8.5}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.3"
              letterSpacing="0.5"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="174" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.2" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'tin':
      return (
        <g>
          {/* Low minimalist pocket lip balm tin + propped lid */}
          <ellipse cx="200" cy="224" rx="54" ry="12" fill={palette.vesselDark} opacity="0.45" />
          <rect x="148" y="182" width="104" height="40" rx="10" fill={`url(#glass-${uid})`} />
          <rect x="146" y="170" width="108" height="18" rx="6" fill={palette.capFill} />
          <rect x="158" y="174" width="32" height="3" rx="1.5" fill={palette.capAccent} opacity="0.65" />
          <rect x="164" y="191" width="72" height="24" fill="#F6F1E7" />
          <text x="200" y="203" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="9.5" letterSpacing="1.8" fill="#2A241E">
            ZURÉA
          </text>
          <text x="200" y="211.5" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="4.8" letterSpacing="0.6" fill="#5D5449">
            {productName.toUpperCase()} · {size}
          </text>
        </g>
      );

    case 'bath-jar':
      return (
        <g>
          {/* Natural cork stopper */}
          <path d="M174 72 L226 72 L222 96 L178 96 Z" fill="#B59367" />
          <line x1="184" y1="80" x2="196" y2="80" stroke="#8C6D46" strokeWidth="1" opacity="0.5" />
          <line x1="205" y1="86" x2="216" y2="86" stroke="#8C6D46" strokeWidth="1" opacity="0.5" />
          {/* Tall glass apothecary canister */}
          <rect x="162" y="96" width="76" height="138" rx="12" fill={`url(#glass-${uid})`} />
          {/* Salt texture base inside glass */}
          <path d="M166 196 Q200 188 234 196 L234 224 C234 229 229 232 224 232 L176 232 C171 232 166 229 166 224 Z" fill="#E8DCCB" opacity="0.32" />
          <rect x="170" y="106" width="6" height="118" rx="3" fill={palette.vesselHighlight} opacity="0.28" />
          {/* Cotton label */}
          <rect x="168" y="128" width="64" height="74" fill="#F6F1E7" />
          <text x="200" y="149" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="12.5" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          <line x1="185" y1="156" x2="215" y2="156" stroke="#C9B99F" strokeWidth="0.7" />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={170 + idx * 9}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.6"
              letterSpacing="0.6"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="195" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" fill="#7D7264">
            {size}
          </text>
        </g>
      );

    case 'pump':
      return (
        <g>
          {/* Minimalist matte black pump */}
          <path d="M196 58 L224 58 L226 65 L206 66 L206 84 L194 84 L194 64 Z" fill={palette.capFill} />
          <rect x="184" y="82" width="32" height="14" rx="2" fill={palette.capFill} />
          {/* Generous amber body wash bottle */}
          <path
            d="M186 96 L214 96 L214 103 C232 110 238 122 238 136 L238 224 C238 230 233 234 226 234 L174 234 C167 234 162 230 162 224 L162 136 C162 122 168 110 186 103 Z"
            fill={`url(#glass-${uid})`}
          />
          <rect x="171" y="122" width="7" height="102" rx="3.5" fill={palette.vesselHighlight} opacity="0.26" />
          <rect x="167" y="136" width="66" height="76" fill="#F6F1E7" />
          <text x="200" y="157" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13" letterSpacing="2" fill="#2A241E">
            ZURÉA
          </text>
          <line x1="185" y1="164" x2="215" y2="164" stroke="#C9B99F" strokeWidth="0.7" />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="200"
              y={178 + idx * 9}
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontSize="5.6"
              letterSpacing="0.5"
              fill="#5D5449"
            >
              {line.toUpperCase()}
            </text>
          ))}
          <text x="200" y="204" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" fill="#7D7264">
            {size}
          </text>
        </g>
      );
  }
}

export function ProductVisual({ product, className = '', eager = false }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.photo && !imgFailed) {
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[#EAE0D0] ${className}`}>
        <img
          src={product.photo}
          alt={`${product.name} concept packaging`}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const palette = TONE_PALETTES[product.vesselTone];
  const uid = `p-${product.id}`;

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-[#EAE0D0] ${className}`}
      role="img"
      aria-label={`${product.name} apothecary packaging concept`}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.backdropTop} />
            <stop offset="100%" stopColor={palette.backdropBottom} />
          </linearGradient>
          <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={palette.vesselDark} />
            <stop offset="28%" stopColor={palette.vesselMain} />
            <stop offset="72%" stopColor={palette.vesselMain} />
            <stop offset="100%" stopColor={palette.vesselDark} />
          </linearGradient>
          <linearGradient id={`shadow-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2A241E" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2A241E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm architectural sunlit plaster wall */}
        <rect width="400" height="300" fill={`url(#bg-${uid})`} />

        {/* Soft diagonal morning window light & shadow */}
        <polygon points="0,0 160,0 75,300 0,300" fill="#2A241E" opacity="0.045" />
        <polygon points="260,0 400,0 400,190 320,190" fill="#FFFFFF" opacity="0.16" />

        {/* Subtle botanical line engraving in upper corner */}
        <g opacity="0.16" stroke="#3F4B37" fill="none" strokeWidth="1">
          <path d="M318 46 Q338 66 346 106" />
          <path d="M333 65 Q347 58 355 66 Q344 74 333 65 Z" />
          <path d="M339 81 Q324 76 318 86 Q331 92 339 81 Z" />
          <path d="M343 93 Q357 88 364 96 Q352 103 343 93 Z" />
        </g>

        {/* Raw travertine stone plinth */}
        <polygon points="82,230 318,230 332,246 68,246" fill={palette.plinthTop} />
        <rect x="68" y="246" width="264" height="24" fill={palette.plinthFront} />
        <line x1="68" y1="246" x2="332" y2="246" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.45" />

        {/* Soft directional shadow cast by vessel */}
        <ellipse cx="222" cy="236" rx="56" ry="7" fill={`url(#shadow-${uid})`} />

        {/* Bespoke vessel illustration */}
        {renderVesselShape(product.vesselType, uid, palette, product.name, product.size)}

        {/* Quiet archival study plate caption */}
        <text
          x="24"
          y="286"
          fontFamily="DM Sans, sans-serif"
          fontSize="8.5"
          letterSpacing="1.4"
          fill="#6E6356"
          opacity="0.8"
        >
          CONCEPT VESSEL · {String(product.id).padStart(2, '0')}
        </text>
      </svg>
    </div>
  );
}
