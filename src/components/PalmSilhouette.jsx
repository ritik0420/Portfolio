export default function PalmSilhouette({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Curved slender Miami palm trunk */}
      <path
        d="M52 440 C66 360, 92 275, 134 195 C154 156, 174 128, 194 106 L205 112 C186 136, 168 164, 150 202 C112 280, 92 362, 82 440 Z"
        fill="currentColor"
      />
      {/* Secondary foreground smaller palm trunk */}
      <path
        d="M12 440 C26 385, 42 335, 68 282 C80 258, 92 238, 108 220 L115 225 C101 244, 89 264, 78 288 C56 338, 42 388, 32 440 Z"
        fill="currentColor"
        opacity="0.72"
      />

      {/* Primary palm crown fronds */}
      <g fill="currentColor">
        {/* Top-left sweeping frond */}
        <path d="M198 110 C162 72, 106 60, 48 82 C92 84, 146 95, 194 114 Z" />
        <path d="M196 112 C145 92, 88 104, 34 142 C82 126, 138 116, 193 116 Z" />
        {/* Upper center arching frond */}
        <path d="M198 108 C184 58, 146 24, 96 14 C138 38, 172 68, 194 110 Z" />
        <path d="M200 108 C216 56, 256 26, 312 24 C264 42, 226 70, 204 110 Z" />
        {/* Right sweeping fronds */}
        <path d="M202 110 C252 78, 308 82, 354 112 C308 102, 254 102, 203 115 Z" />
        <path d="M202 114 C252 110, 304 134, 342 178 C298 148, 250 128, 200 119 Z" />
        {/* Lower drooping fronds */}
        <path d="M194 116 C150 132, 114 166, 92 212 C124 176, 158 144, 197 120 Z" />
        <path d="M202 116 C238 142, 266 184, 276 232 C252 192, 226 154, 199 120 Z" />
      </g>

      {/* Secondary smaller palm crown */}
      <g fill="currentColor" opacity="0.72">
        <path d="M111 222 C82 194, 40 190, 6 206 C42 206, 78 210, 109 225 Z" />
        <path d="M112 222 C110 184, 86 156, 52 146 C80 166, 98 190, 108 222 Z" />
        <path d="M113 223 C142 196, 180 196, 212 216 C178 210, 144 212, 114 226 Z" />
        <path d="M112 225 C144 228, 174 252, 192 284 C168 258, 140 240, 110 228 Z" />
        <path d="M108 225 C78 238, 52 266, 38 302 C60 272, 84 248, 110 228 Z" />
      </g>
    </svg>
  )
}
