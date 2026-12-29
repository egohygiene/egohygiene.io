import wrap from "./wrap.svg";

export function Poster() {
  return (
    <svg role="img" aria-label="Sunrise mug, front view" viewBox="0 0 520 360">
      <title>Orange sun over plum hills and a teal sea on a cream mug</title>
      <defs>
        <linearGradient id="ceramic">
          <stop stopColor="#a1897c" />
          <stop offset=".16" stopColor="#f5e5cb" />
          <stop offset=".39" stopColor="#fff8eb" />
          <stop offset=".72" stopColor="#ead6c4" />
          <stop offset="1" stopColor="#a89685" />
        </linearGradient>
        <linearGradient id="glaze">
          <stop stopColor="#331f26" stopOpacity=".42" />
          <stop offset=".16" stopColor="white" stopOpacity=".22" />
          <stop offset=".3" stopColor="white" stopOpacity="0" />
          <stop offset=".7" stopColor="#321b21" stopOpacity="0" />
          <stop offset="1" stopColor="#321b21" stopOpacity=".52" />
        </linearGradient>
        <clipPath id="band">
          <path d="M111 82Q217 115 340 82L330 284Q233 323 120 284Z" />
        </clipPath>
      </defs>
      <path d="M325 109C456 61 441 252 319 248" stroke="#998476" strokeWidth="30" fill="none" />
      <path
        d="M325 106C457 58 441 249 319 245"
        stroke="url(#ceramic)"
        strokeWidth="25"
        fill="none"
      />
      <path d="M110 56H341L329 305C322 338 129 338 121 305Z" fill="url(#ceramic)" />
      <g clipPath="url(#band)">
        <image href={wrap} x="-130" y="79" width="710" height="230" preserveAspectRatio="none" />
        <rect x="110" y="79" width="232" height="230" fill="url(#glaze)" />
      </g>
      <ellipse
        cx="225.5"
        cy="56"
        rx="111.5"
        ry="23"
        fill="url(#ceramic)"
        stroke="#fff3dc"
        strokeWidth="8"
      />
      <ellipse cx="225" cy="56" rx="107" ry="18" fill="#65442d" opacity=".17" />
    </svg>
  );
}
