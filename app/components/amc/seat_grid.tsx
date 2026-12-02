// A crop of the seatingLayout grid from the AMC post: rows F–K, columns 3–14
// of the 20 × 30 grid, drawn like a theater: the screen up top, the front
// rows narrowing at the corners, an aisle down column 9. Every cell comes back
// from the API, including the empty ones, which are `NotASeat`; besides the
// corners and the aisle, a few are scattered at random (one beside the
// wheelchair space, where you'd expect a companion seat). Row letters skip I
// (row 8 is J), and seat names count seats, not cells. H7, H8, the gap after
// it, and J7 match the JSON sample in the post.

type Cell = "seat" | "sold" | "wheelchair" | "gap";

const FIRST_COLUMN = 3;

// o = available, x = sold, w = wheelchair, . = NotASeat
const LAYOUT = [
  { index: 5, letter: "F", cells: ". . o x o o . o . o . ." },
  { index: 6, letter: "G", cells: ". o x x o o . o o o o ." },
  { index: 7, letter: "H", cells: "o o o o o x . o o x o o" },
  { index: 8, letter: "J", cells: "o o o o w . . o o o x o" },
  { index: 9, letter: "K", cells: "o o . o o o . o o x x o" },
];

const CELL_CODE: Record<string, Cell> = {
  o: "seat",
  x: "sold",
  w: "wheelchair",
  ".": "gap",
};

const ROWS = LAYOUT.map(({ index, letter, cells }) => ({
  index,
  letter,
  cells: cells.split(" ").map((code) => CELL_CODE[code]),
}));
const COLUMN_COUNT = ROWS[0].cells.length;

const TYPE: Record<Cell, string> = {
  seat: "CanReserve",
  sold: "CanReserve, sold",
  wheelchair: "Wheelchair",
  gap: "NotASeat",
};

const SEAT_SHAPE = "rounded-t-[35%] rounded-b-[20%]";
const CELL_STYLE: Record<Cell, string> = {
  seat: `${SEAT_SHAPE} bg-neutral-500`,
  sold: `${SEAT_SHAPE} bg-neutral-800 text-neutral-500`,
  wheelchair: `${SEAT_SHAPE} bg-sky-600 text-white`,
  gap: "rounded-[20%] border border-dashed border-neutral-700",
};

const LEGEND: { cell: Cell; label: string }[] = [
  { cell: "seat", label: "Available" },
  { cell: "sold", label: "Sold" },
  { cell: "wheelchair", label: "Wheelchair" },
  { cell: "gap", label: "NotASeat" },
];

// Lucide's "accessibility" and "x", inlined so the post needs no icon package.
function WheelchairIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[60%]"
    >
      <circle cx="16" cy="4" r="1" />
      <path d="m18 19 1-7-6 1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </svg>
  );
}

function SoldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[45%]"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function AmcSeatGrid() {
  return (
    <figure
      className="not-prose my-8 rounded-md border border-neutral-800 bg-neutral-950 px-5 py-6 sm:px-8"
      aria-label="A crop of the theater's seat grid, rows F through K, with the screen at the top. NotASeat cells fill the corners where the front rows narrow and the aisle down the middle, plus a few scattered at random, including one next to the wheelchair space at J7. A few seats, including H8, are sold."
    >
      <div
        className="mx-auto grid max-w-md items-center gap-[clamp(3px,1vw,6px)]"
        style={{
          gridTemplateColumns: `repeat(${COLUMN_COUNT}, minmax(0, 1fr))`,
        }}
        aria-hidden="true"
      >
        {/* The screen, a little wider than the seats */}
        <span className="col-span-full -mx-3 mb-5 text-neutral-500 sm:-mx-6">
          <svg
            viewBox="0 0 100 8"
            preserveAspectRatio="none"
            className="h-3 w-full overflow-visible"
          >
            <path
              d="M1 7 Q50 0 99 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>

        {ROWS.map(({ index, letter, cells }) => {
          let seatNumber = FIRST_COLUMN - 1;
          return cells.map((cell, i) => {
            const column = FIRST_COLUMN + i;
            if (cell !== "gap") seatNumber += 1;
            const name = cell === "gap" ? "" : `${letter}${seatNumber}`;
            return (
              <span
                key={`${index}-${column}`}
                title={`row ${index}, column ${column}: ${name ? `${name}, ` : ""}${TYPE[cell]}`}
                className={`flex aspect-square items-center justify-center ${CELL_STYLE[cell]}`}
              >
                {cell === "wheelchair" && <WheelchairIcon />}
                {cell === "sold" && <SoldIcon />}
              </span>
            );
          });
        })}
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-neutral-400 sm:gap-x-6">
        {LEGEND.map(({ cell, label }) => (
          <li key={cell} className="flex items-center gap-2">
            <span
              className={`size-3 shrink-0 ${CELL_STYLE[cell]}`}
              aria-hidden="true"
            />
            {cell === "gap" ? (
              <code className="text-[13px]">{label}</code>
            ) : (
              label
            )}
          </li>
        ))}
      </ul>
    </figure>
  );
}
