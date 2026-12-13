// Class strings shared by several components. Only Bumpist token names are used:
// Tailwind's default colors, radii and shadows don't exist in a Bumpist app.

/** Keyboard focus: a 2px ring in the focus-ring token (3:1 against bg, checked by the token gate). */
export const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

/** Text fields and select triggers. 48px tall on consumer screens, 40px in workspace. */
export const controlBase = [
  "w-full rounded-control border border-input bg-bg text-fg placeholder:text-fg-muted",
  "h-12 px-4 text-base workspace:h-10 workspace:px-3 workspace:text-sm",
  "transition-colors motion-reduce:transition-none",
  "disabled:cursor-not-allowed disabled:opacity-60",
  "aria-invalid:border-negative",
  focusRing,
].join(" ");
