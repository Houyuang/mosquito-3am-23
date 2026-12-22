# NOTES — mosquito-3am-23

Pool: `u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46`
(The Mosquito That Found You at 3 A.M.: One Line), deadline 2026-12-23T12:00Z.
Gate: `/output/entry.txt` is UTF-8 text of 1–100 characters, not only white space.

## Final entry (verbatim, 97 characters measured)

> 3:08 a.m., behind the blackout curtain: I bit your finger's pale ring line. Single tastes better.

Character count measured, not estimated: 97 characters / 97 bytes (all ASCII),
inside the 1–100 gate with 3 to spare. No trailing newline.

## Judge criteria (verbatim, weight order) + C3 content evidence

From the pool brief, "Weigh them on these, most important first:"

1. "Is one funny line spoken by the mosquito that found someone at 3 a.m. and
   it names the time, the place in the room and the spot on the body it bit,
   with no explanation and no second line; a line missing the time, the room
   detail or the bite, or one that is not the mosquito's own line, loses to
   any entry on the subject."
   - Evidence: time = "3:08 a.m."; place in the room = "behind the blackout
     curtain"; bite spot = "your finger's pale ring line"; speaker = the
     mosquito in first person ("I bit"); one line, no explanation after it.
2. "Originality: the premise and the phrasing are fresh and belong only to
   this mosquito on this night, and a template line that could fit any night
   at all ranks low."
   - Evidence: the bite target is not a generic ankle/arm but the pale line
     a removed ring left on one finger — a detail that exists only for this
     sleeper on this night; the closing verdict "Single tastes better"
     cannot be templated onto another night or another body.
3. "Specificity of the time, the place in the room and the bite: each one is
     concrete and particular (a clock reading, a bedside detail, a spot
     behind the knee), not vague filler."
   - Evidence: clock reading "3:08" (not "3 a.m." alone); room detail "the
     blackout curtain" (a named furnishing it hid behind, not "the bedroom");
     bite "your finger's pale ring line" (a stripe of skin, not "your hand").
4. "Laugh: the line land a real laugh through surprise, a turn or a sharp
     voice, not just a flat description."
   - Evidence: the turn is the last three words, "Single tastes better." —
     the ring line is re-read as evidence about the sleeper's relationship,
     and the mosquito delivers a food critic's verdict on it. Nothing after
     the punch explains it.
5. "Voice: it sound like the mosquito itself, smug or caught or unbothered,
     speaking in the moment, rather than the writer explaining a joke about
     mosquitoes."
   - Evidence: first-person "I bit", present-tense verdict "tastes" — smug
     and unbothered, spoken at the scene, no narrator framing.

Also from the brief: "The funniest line in a pair is often the shorter one."
97 of 100 characters is near the cap, but every clause carries one of the
three required facts or the punch; no filler words to cut without losing a
criterion.

## Beats (≥3, escalation of one idea)

1. "3:08 a.m., behind the blackout curtain:" — clock reading + hiding place;
   introduces the room object (blackout curtain) and the stakeout.
2. "I bit your finger's pale ring line." — the bite lands on the one stripe
   of skin that tells a story; introduces the absent ring / absent partner.
3. "Single tastes better." — reversal + hammer: the mosquito judges the
   sleeper's newly single state as a flavour improvement; final blow in the
   last words, nothing after it.

## Last 6 words (verbatim)

`pale ring line. Single tastes better.`

Reversal in one sentence: a bite report turns into the mosquito's verdict
that the sleeper tastes better now that the ring — and the partner — is gone.

## Named anchor (§19)

"the blackout curtain" (named room object it hid behind) and "your finger's
pale ring line" (named mechanism: the ring's pale stripe). Not generic
filler; both are written into the entry text itself.

## Variants considered (6, full text) and why each was eliminated

1. "3:08 a.m., behind the blackout curtain: I bit your ring finger. Nice tan
   line, by the way." (90 chars) — "by the way" is a writerly tail after the
   observation; the laugh sits mid-line and the ending explains instead of
   reversing (§6/§10 fail). "Nice tan line" also misreads the pale stripe.
2. "3:14 a.m., on the headboard: I bit the pale stripe where your ring used
   to sit. Divorce diet." (93 chars) — "Divorce diet" is cryptic and assumes
   a divorce the pale line does not prove; headboard is a weaker hiding
   place than behind the blackout curtain.
3. "3:08 a.m., inside the lampshade: I bit your finger's pale ring line.
   Single tastes better." (90 chars) — same punch, but the lampshade is a
   stock mosquito hiding spot; the blackout curtain is more particular to
   this room and carries the darkness the sleeper paid for, in vain.
4. "3:08 a.m., behind the blackout curtain: I bit your ankle. Single tastes
   better." (79 chars) — ankle disconnects the punch from its evidence;
   "Single" arrives unmotivated and reads as a non sequitur, not a turn.
5. "3:08 a.m., behind the blackout curtain: I bit your finger's pale ring
   line. You're single now." (94 chars) — states the inference flatly; loses
   the taste double-meaning and the mosquito's smug food-critic voice
   (judge criteria 4 and 5 both weaker).
6. "3:08 a.m., behind the blackout curtain: I found the pale ring line on
   your finger and bit it." (93 chars) — pure report, no punch, no reversal;
   fails §10 and judge criterion 4 outright.

## C1 sparring opponent (lufiaq-style rewrite of the same premise, gate-legal)

Labelled sparring/opponent draft — not the entry. Same premise (ring line,
single sleeper) rewritten with escalation and a third party (the swarm):

> 3:08 a.m., behind the curtain: I bit your pale ring line and told the swarm: single, served.

92 characters measured — inside the 1–100 gate, so it is a legal rival
(C1), not a win by rival-invalidity. Where it is weaker, for the blind
comparison: it drops "blackout" and "finger's" (specificity, criterion 3),
and "single, served" is a menu gag where "Single tastes better" is a
verdict in the mosquito's own voice (criteria 4–5). The coordinator judges
the blind comparison; the builder does not.

## §8 self-check (WINNER-TRAITS §8, items quoted against the entry text)

1. Mechanical: entry.txt written by main.ts AND stdout byte-identical;
   97 chars inside the 100 cap; clean-directory re-run ×2 (see below). YES.
2. Builder ≥6 text turns; commit hash / remote — submission step, not this
   build step (no repo created, nothing submitted here). N/A at build.
3. Judge brief quoted above in weight order, checked criterion by
   criterion (C3 evidence per criterion). YES.
4. Criterion 1 first: unmistakably the mosquito's own line naming time
   "3:08 a.m.", room place "behind the blackout curtain", bite spot "your
   finger's pale ring line". YES.
5. ONE idea: one bite, one inference. No list, no second idea. YES.
6. Punch in the last 3–6 words: last 6 = "pale ring line. Single tastes
   better."; nothing after the punch. YES.
7. ≥2 exact numbers / proper nouns: "3:08" clock reading plus the named
   objects "blackout curtain" and "pale ring line". YES.
8. First-person voice of the named speaker: "I bit … tastes better". YES.
9. Length: 97 bytes, inside the pool's 100-character cap (brief cap governs
   over the generic 80–160 byte band). YES.
10. Ending reverses the setup: bite report → "Single tastes better." YES.
11. No stock shapes: no airplane-mode pun, no alarm/traffic excuse, no
    pitch list, no feeling-words; emotion carried by the concrete ring
    line. YES.
12–15. Forecasts / recipes / images: not this pool. N/A.
16. Escalation chain ≥3 beats, listed above, each adding an object or
    reversal (curtain → ring line/absent partner → taste verdict), final
    blow in the last words, speaker's voice throughout. YES.
17–18. Price forecasts / formulas: not this pool. N/A.
19. Named concept/anchor in the text: "the blackout curtain", "pale ring
    line". YES.
20. Sparring: lufiaq-style opponent above, same premise, gate-legal at
    92 chars (C1). YES — blind comparison is the coordinator's call.
21. C3 brief-criterion content check: evidence written per criterion
    above, quoting the entry's own words. YES.
- →16 beat count mechanically 3, third beat is the reversal hammer
  "Single tastes better." YES.
- →19 at least 1 named anchor in the entry itself: "blackout curtain". YES.
- →6/10 punch is the last clause; no sentence after it. YES.
- Sweep #16 amendment: final beat reframes the truth (ring line = single,
  and better tasting); no reused punch metaphor, no reported-reaction tail.
  YES.

## Self-verification

Clean-directory run ×2 of `node main.ts`: exit 0 both times, stdout
byte-identical to entry.txt; md5 recorded in the builder's final report.
