type Mood = 'happy' | 'cheer' | 'sad' | 'sleepy' | 'think'

export function Puffin({
  mood = 'happy',
  size = 120,
  className = '',
}: {
  mood?: Mood
  size?: number
  className?: string
}) {
  const cheer = mood === 'cheer'
  const sad = mood === 'sad'
  const sleepy = mood === 'sleepy'
  const think = mood === 'think'

  return (
    <svg
      className={`puffin ${className}`}
      width={size}
      height={size}
      viewBox="0 0 160 160"
      role="img"
      aria-label="Puffi, la mascota de NorskLingo"
    >
      <ellipse cx="80" cy="150" rx="38" ry="6" fill="rgba(60, 60, 60, 0.12)" />
      {cheer && (
        <g className="puffin-sparkles">
          <path d="M24 46 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffc800" />
          <path d="M136 38 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#1cb0f6" />
          <path d="M140 102 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#ce82ff" />
        </g>
      )}
      <g
        className={cheer ? 'puffin-wing puffin-wing-left is-up' : 'puffin-wing puffin-wing-left'}
        style={{ transformOrigin: '38px 88px' }}
      >
        <path d="M38 76 C22 84 18 108 30 121 C39 128 46 118 43 106 Z" fill="#1c2128" />
      </g>
      <g
        className={cheer ? 'puffin-wing puffin-wing-right is-up' : 'puffin-wing puffin-wing-right'}
        style={{ transformOrigin: '122px 88px' }}
      >
        <path d="M122 76 C138 84 142 108 130 121 C121 128 114 118 117 106 Z" fill="#1c2128" />
      </g>
      <path
        d="M52 140 C52 148 40 150 34 146 C30 143 34 138 41 138 Z"
        fill="#ff9600"
        stroke="#e08600"
        strokeWidth="2"
      />
      <path
        d="M108 140 C108 148 120 150 126 146 C130 143 126 138 119 138 Z"
        fill="#ff9600"
        stroke="#e08600"
        strokeWidth="2"
      />
      <path
        d="M80 22 C116 22 138 50 138 91 C138 124 113 146 80 146 C47 146 22 124 22 91 C22 50 44 22 80 22 Z"
        fill="#232a33"
      />
      <ellipse cx="80" cy="108" rx="34" ry="33" fill="#f7fafc" />
      <path
        d="M80 38 C60 38 48 52 50 70 C52 88 64 96 80 96 C96 96 108 88 110 70 C112 52 100 38 80 38 Z"
        fill="#f7fafc"
      />
      <ellipse cx="57" cy="84" rx="7" ry="4.5" fill="#ffb3c7" opacity="0.8" />
      <ellipse cx="103" cy="84" rx="7" ry="4.5" fill="#ffb3c7" opacity="0.8" />
      {sleepy ? (
        <>
          <path d="M61 68 q6 4 12 0" fill="none" stroke="#232a33" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M87 68 q6 4 12 0" fill="none" stroke="#232a33" strokeWidth="3.2" strokeLinecap="round" />
          <text x="122" y="52" fontSize="14" fontWeight="900" fill="#1cb0f6" fontFamily="Nunito, sans-serif">
            z
          </text>
          <text x="132" y="40" fontSize="10" fontWeight="900" fill="#1cb0f6" fontFamily="Nunito, sans-serif">
            z
          </text>
        </>
      ) : (
        <>
          <g>
            <circle cx="67" cy="69" r="5.2" fill="#232a33" />
            <circle cx="68.8" cy="67.2" r="1.6" fill="#ffffff" />
          </g>
          <g>
            {think ? (
              <path d="M89 69 q6 -3 11 0" fill="none" stroke="#232a33" strokeWidth="3" strokeLinecap="round" />
            ) : (
              <>
                <circle cx="94" cy="69" r="5.2" fill="#232a33" />
                <circle cx="95.8" cy="67.2" r="1.6" fill="#ffffff" />
              </>
            )}
          </g>
          {sad && (
            <>
              <path d="M58 58 q8 -5 16 0" fill="none" stroke="#232a33" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M87 58 q8 -5 16 0" fill="none" stroke="#232a33" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M71 80 q0 8 5 9 q5 1 6 -5" fill="none" stroke="#7fd3ff" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {think && (
            <g>
              <circle cx="126" cy="34" r="4" fill="#e5e5e5" />
              <circle cx="135" cy="24" r="6" fill="#e5e5e5" />
              <circle cx="148" cy="12" r="9" fill="#ffffff" stroke="#e5e5e5" strokeWidth="2" />
              <text x="145" y="17" fontSize="12" fontWeight="900" fill="#3c3c3c" fontFamily="Nunito, sans-serif">
                ?
              </text>
            </g>
          )}
        </>
      )}
      {cheer ? (
        <g>
          <path d="M80 82 C91 82 100 87 103 92 L80 95 L57 92 C60 87 69 82 80 82 Z" fill="#ff9600" stroke="#e08600" strokeWidth="2" />
          <path d="M80 96 L99 92 C96 101 88 106 80 106 C72 106 64 101 61 92 Z" fill="#ffb020" stroke="#e08600" strokeWidth="2" />
          <path d="M67 96 q13 5 26 0 q-4 6 -13 6 q-9 0 -13 -6z" fill="#b23a2b" />
        </g>
      ) : sad ? (
        <path d="M60 89 C68 86 76 87 80 89 C84 87 92 86 100 89 C96 96 88 98 80 98 C72 98 64 96 60 89 Z" fill="#ff9600" stroke="#e08600" strokeWidth="2" />
      ) : (
        <g>
          <path d="M80 82 C90 82 99 86 102 90 C98 95 90 97 80 97 C70 97 62 95 58 90 C61 86 70 82 80 82 Z" fill="#ff9600" stroke="#e08600" strokeWidth="2" />
          <path d="M64 90 C70 88 74 88 80 89 C86 88 90 88 96 90" fill="none" stroke="#e08600" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="73" cy="89" r="1.4" fill="#ffe08a" />
          <circle cx="88" cy="89" r="1.4" fill="#ffe08a" />
        </g>
      )}
    </svg>
  )
}
