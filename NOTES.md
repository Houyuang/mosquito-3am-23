# Mosquito at 3 a.m. — build notes

## The line

"3:08 a.m., behind the blackout curtain: I bit your finger's pale ring
line. Single tastes better."

97 characters against a 1–100 gate. One line, no explanation after it,
spoken by the mosquito in the first person.

## Why this premise

The brief asks for three named facts — the time, a place in the room,
and the bite spot — and warns that a template line which could fit any
3 a.m. loses. So each fact here is load-bearing rather than decorative:

- Time: "3:08 a.m." is a clock reading, not "the middle of the night".
  The odd eight minutes say this happened on one particular night.
- Place: "behind the blackout curtain" is where a mosquito actually
  waits out the day, and it puts the speaker inside this room, watching.
- Bite: "your finger's pale ring line" is the one spot on a body that
  tells a story by itself. A pale band means a ring sat there for a
  long time and is not there tonight.

The three facts then pay off in three words: "Single tastes better."
The mosquito has read the evidence on the finger and drawn the obvious
conclusion. Nothing after that sentence explains it, because the pale
line already did the explaining.

## Sparring: opponent lines considered and beaten

Opponent A (template): "3 a.m. by your bed, I bit your ankle — thanks
for the midnight snack!" All three facts are present, but the ankle
and the snack could be any mosquito on any night; the punchline is a
stock phrase. The winner's bite spot could not be swapped for another
body part without killing the joke.

Opponent B (specific but flat): "3:12 a.m., on the lampshade: I bit
the mole beside your left knee. Five stars, would bite again." The
detail is concrete, yet the verdict is a review-site cliche and the
mole means nothing. In the winner, the detail is the verdict's proof.

Opponent C (funny, missing a fact): "I found the pale line your ring
left, so I bit it. Single tastes better." Same engine, but no clock
and no room; against the brief's first criterion it loses to any line
that names all three. The final line keeps the engine and restores
the two missing facts in its first six words.

## Revision pass

The first draft of main.ts carried the line without "pale" (92
characters). That trim was reversed in a second pass: "pale" is the
visual evidence that the ring came off recently, and without it "ring
line" could be read as a groove or a tan line with no story. Five
characters of headroom remain, so the word costs nothing at the gate
and buys the specificity the judge brief ranks third. The same pass
tightened the in-program gate check to assert the clock reading, the
first-person "I bit", and the absence of a second line, so the
program refuses to emit a line that drifts off-brief.

## Checks

- Character count: 97, inside the 1–100 gate, no trailing newline in
  entry.txt and none added on stdout.
- Three elements present in order: 3:08 a.m. / behind the blackout
  curtain / finger's pale ring line.
- Last six words: "pale ring line. Single tastes better." — the
  sentence ends on the punch, with no explanation tail.
- Clean-directory runs of `node main.ts` exit 0 and produce stdout
  identical to entry.txt byte for byte (verified twice at staging).
- Node standard library only; no dependencies, no network, no model
  call at run time. The line is fixed, so both grading runs agree.

## What was deliberately left out

No second sentence of setup, no "sorry", no blood-type joke, no
whining about being swatted. Each of those is a mosquito trope that
would spend characters the ring-line premise uses better. The voice
stays dry and a little smug, which is how a mosquito that has been
behind the curtain all evening would sound at 3:08 a.m.
