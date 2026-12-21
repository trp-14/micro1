/** The payment route from Jakarta to Shenzhen, in the map's 1200 by 420 space. */
export const routePath = "M130 300C330 90 520 380 700 230S1000 60 1080 140";

/** The land and shallow water of the flat map. Place it inside an svg. */
export function MapShapes() {
  return (
    <>
      <path
        d="M0 150C120 130 270 180 320 270C350 330 330 390 350 420H0Z"
        className="fill-water-mid"
      />
      <path
        d="M0 200C100 185 200 215 235 285C260 335 235 385 250 420H0Z"
        className="fill-water-deep"
      />
      <path
        d="M-10 250C60 240 110 260 130 300C150 340 125 380 150 430H-10Z"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        className="fill-sand stroke-ink"
      />
      <path
        d="M1210 -370C1040 -350 880 -120 860 0C850 60 850 160 910 220C980 290 1100 330 1210 320Z"
        className="fill-water-mid"
      />
      <path
        d="M1210 -320C1110 -300 1020 -100 970 0C940 60 950 150 1000 195C1060 245 1130 280 1210 275Z"
        className="fill-water-deep"
      />
      <path
        d="M1210 -230C1170 -200 1150 -75 1085 0C1050 40 1100 90 1080 140C1070 185 1130 225 1210 230Z"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        className="fill-sand stroke-ink"
      />
    </>
  );
}
