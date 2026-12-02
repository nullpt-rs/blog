import "./the_odyssey.css";

// *The Odyssey*, with a Trojan horse that rolls up out of the title on hover
// (the AMC post's running joke is that I'd sneak anything into the theater).
// Pure CSS (the_odyssey.css), so it costs the page no JavaScript; with
// reduced motion the horse fades in instead of popping and rocking. On
// phones a tap shows it, since iOS gives tapped elements :hover.

function TrojanHorse() {
  return (
    <svg viewBox="0 0 44 40" className="odyssey-horse" aria-hidden="true">
      {/* wheeled platform */}
      <rect x="3" y="29" width="34" height="4" rx="1.5" className="odyssey-dark" />
      <g className="odyssey-wheel" style={{ transformOrigin: "10px 35px" }}>
        <circle cx="10" cy="35" r="3.5" className="odyssey-dark" />
        <path d="M10 31.5v7M6.5 35h7" className="odyssey-spoke" />
      </g>
      <g className="odyssey-wheel" style={{ transformOrigin: "30px 35px" }}>
        <circle cx="30" cy="35" r="3.5" className="odyssey-dark" />
        <path d="M30 31.5v7M26.5 35h7" className="odyssey-spoke" />
      </g>
      {/* legs */}
      <rect x="9" y="19" width="3" height="10.5" rx="1" className="odyssey-wood" />
      <rect x="14" y="19" width="3" height="10.5" rx="1" className="odyssey-wood" />
      <rect x="25" y="19" width="3" height="10.5" rx="1" className="odyssey-wood" />
      <rect x="30" y="19" width="3" height="10.5" rx="1" className="odyssey-wood" />
      {/* tail */}
      <path d="M8.5 13.5c-3 1-4.5 4-4 8" className="odyssey-tail" />
      {/* body, with the hatch the Greeks climb out of */}
      <rect x="7.5" y="11.5" width="27" height="9.5" rx="4" className="odyssey-wood" />
      <rect x="16" y="14.5" width="7" height="4.5" rx="0.75" className="odyssey-hatch" />
      {/* neck and head */}
      <path d="M27 13.5 31.5 3.5h5l-3.5 11z" className="odyssey-wood" />
      <rect x="31" y="2" width="11" height="5.5" rx="2" className="odyssey-wood" />
      <path d="M32.5 2.5 33.5-0.5 35.5 2.5z" className="odyssey-wood" />
      <circle cx="37" cy="4.2" r="0.9" className="odyssey-eye" />
      {/* mane */}
      <path d="M30.5 5.5 28 11" className="odyssey-mane" />
    </svg>
  );
}

export default function TheOdyssey({
  children = "The Odyssey",
}: {
  children?: React.ReactNode;
}) {
  return (
    <span className="odyssey">
      <em>{children}</em>
      <TrojanHorse />
    </span>
  );
}
