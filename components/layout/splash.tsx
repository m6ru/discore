/**
 * The icon's scorecard table with the wordmark under it, shown on a device's first open
 * only. The script runs before the first paint: a device that has seen it
 * gets `data-splash="seen"` on <html> and the CSS hides the splash, so a
 * returning player never sees a flash. Animation and timing live in
 * globals.css (about 1.8 s, never blocks taps).
 */
/** Par, birdie, par / par, par, double: the same cells as the app icon. */
const FILLS = [
  "bg-primary-foreground",
  "bg-good",
  "bg-primary-foreground",
  "bg-primary-foreground",
  "bg-primary-foreground",
  "bg-over-strong",
];

const SEEN_KEY = "discore-splash-seen";

const rememberScript = `try{if(localStorage.getItem("${SEEN_KEY}")){document.documentElement.dataset.splash="seen"}else{localStorage.setItem("${SEEN_KEY}","1")}}catch(e){document.documentElement.dataset.splash="seen"}`;

export function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: rememberScript }} />
      <div aria-hidden className="splash">
        {/* The icon's table (two players × three holes), filling in row by row. */}
        <span className="grid grid-cols-3 gap-[9px]">
          {FILLS.map((fill, index) => (
            <span key={index} className="splash-cell">
              <span className={fill} />
            </span>
          ))}
        </span>
        <span className="mt-7 font-display text-[60px] font-bold leading-none tracking-[-0.03em]">
          discTable
        </span>
      </div>
    </>
  );
}
