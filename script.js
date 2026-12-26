const N = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const m = (s) => 12 * (+s.slice(-1) + 1) + N.indexOf(s.slice(0, -1));
const nm = (n) => N[n % 12] + (Math.floor(n / 12) - 1);
const q = (s) => s.split(" ").map((c) => c.split("+").map(m));
const L = {
  "Staff reading": [
    [
      "Treble clef lines",
      "The staff has five lines. The treble clef is usually for the right hand. Its lines from bottom to top are E G B D F: Every Good Boy Does Fine.",
      "E4 G4 B4 D5 F5",
    ],
    [
      "Treble clef spaces",
      "The four spaces spell F A C E from bottom to top.",
      "F4 A4 C5 E5",
    ],
    [
      "Ledger lines and middle C",
      "Short extra lines extend the staff. Middle C sits one ledger line below the treble staff.",
      "C4 D4 E4 D4 C4 A5 C4",
    ],
    [
      "Bass clef",
      "Usually the left hand. Middle line is D3, top line is A3, and middle C is one ledger line above the staff.",
      "D3 F3 A3 C3 E3 G3 C4",
      "bass",
    ],
    [
      "Read a melody",
      "Read by steps and skips: line to the next space is a step, line to the next line is a skip. Count one beat for each note.",
      "C4 D4 E4 C4 E4 F4 G4 E4 G4 F4 D4 C4",
    ],
  ],
  Beginner: [
    [
      "Find middle C",
      "Sit tall, wrists level, fingers curved. Black keys come in groups of two and three. C is the white key just left of any group of two. Middle C is C4. Play it with your right thumb (finger 1).",
      "C4 C4 C4 C4",
    ],
    [
      "Five-finger position",
      "Rest right-hand fingers 1 to 5 on C D E F G, one finger per key. Go up and back down, slowly and evenly.",
      "C4 D4 E4 F4 G4 F4 E4 D4 C4",
    ],
    [
      "C major scale",
      "Fingering: 1 2 3, tuck the thumb under to F, then 1 2 3 4 5. Keep your wrist still as the thumb passes.",
      "C4 D4 E4 F4 G4 A4 B4 C5",
    ],
    [
      "Ode to Joy",
      "Beethoven’s theme, in five-finger position. Count a steady 1 2 3 4.",
      "E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4",
    ],
    [
      "Your first chords",
      "A triad is three notes: root, third and fifth. Use fingers 1 3 5 and press them together.",
      "C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4",
    ],
  ],
  Intermediate: [
    [
      "G major scale",
      "One sharp: F#. Use the same fingering as C major. Then learn it with the left hand (5 4 3 2 1 3 2 1) an octave lower.",
      "G4 A4 B4 C5 D5 E5 F#5 G5",
    ],
    [
      "A natural minor",
      "The relative minor of C major: same keys, starting on A, with a darker sound.",
      "A3 B3 C4 D4 E4 F4 G4 A4",
    ],
    [
      "I–IV–V–I with inversions",
      "Inversions keep your hand close, so chord changes are smooth.",
      "C4+E4+G4 C4+F4+A4 B3+D4+G4 C4+E4+G4",
    ],
    [
      "Broken chords",
      "Play C, A minor, F and G one note at a time. Practise with a metronome at 60 bpm.",
      "C4 E4 G4 E4 A3 C4 E4 C4 F3 A3 C4 A3 G3 B3 D4 B3",
    ],
    [
      "Minuet in G (opening)",
      "By Christian Petzold. Lift lightly between the repeated Gs.",
      "D5 G4 A4 B4 C5 D5 G4 G4 E5 C5 D5 E5 F#5 G5 G4 G4",
    ],
  ],
  Advanced: [
    [
      "Two-octave C scale",
      "Fingering: 123 1234 123 12345. Aim for even volume, then add the left hand.",
      "C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5 A5 B5 C6",
    ],
    [
      "A harmonic minor",
      "Raise the 7th to G#. Listen for the wide step between F and G#.",
      "A3 B3 C4 D4 E4 F4 G#4 A4",
    ],
    [
      "Seventh chords: ii–V–I",
      "The core jazz progression: Dm7, G7, Cmaj7. Roll them if one hand can’t press all four.",
      "D4+F4+A4+C5 D4+F4+G4+B4 C4+E4+G4+B4",
    ],
    [
      "C blues scale",
      "Improvise with these notes over a C7 chord in your left hand. Try swung rhythm.",
      "C4 D#4 F4 F#4 G4 A#4 C5 A#4 G4 F#4 F4 D#4 C4",
    ],
    [
      "Für Elise (opening)",
      "Beethoven. Play softly, then add the left-hand arpeggios from a printed score.",
      "E5 D#5 E5 D#5 E5 B4 D5 C5 A4 C4 E4 A4 B4 E4 G#4 B4 C5",
    ],
  ],
  Exercises: [
    [
      "Skipping fingers",
      "Trains each finger to move on its own.",
      "C4 E4 D4 F4 E4 G4 F4 D4 C4",
    ],
    [
      "Finger pairs",
      "Strengthens neighbouring fingers, especially 4 and 5.",
      "C4 D4 C4 D4 E4 F4 E4 F4 F4 G4 F4 G4",
    ],
    ["Thumb under", "Prepares your hand for scales.", "C4 D4 E4 F4 E4 D4 C4"],
    ["Finger swap", "Change finger on the same key.", "G4 G4 G4 G4"],
    [
      "Chord jumps",
      "Moves your whole hand between two chords.",
      "C4+E4+G4 G4+B4+D5 C4+E4+G4 G4+B4+D5",
    ],
    [
      "Long staff practice",
      "A long line of notes: up two octaves and back down.",
      "C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5 A5 B5 C6 B5 A5 G5 F5 E5 D5 C5 B4 A4 G4 F4 E4 D4 C4",
    ],
  ],
};
const F = {
  "Staff reading": [
    "1 2 3 4 5",
    "1 2 3 5",
    "1 2 3 2 1 5 1",
    "4 2 1 5 3 2 1",
    "1 2 3 1 3 4 5 3 5 4 2 1",
  ],
  Beginner: [
    "1 1 1 1",
    "1 2 3 4 5 4 3 2 1",
    "1 2 3 1 2 3 4 5",
    "3 3 4 5 5 4 3 2 1 1 2 3 3 2 2",
    "135 135 135 135",
  ],
  Intermediate: [
    "1 2 3 1 2 3 4 5",
    "1 2 3 1 2 3 4 5",
    "135 135 125 135",
    "1 3 5 3 1 3 5 3 1 3 5 3 1 3 5 3",
    "5 1 2 3 4 5 1 1 5 1 2 3 4 5 1 1",
  ],
  Advanced: [
    "1 2 3 1 2 3 4 1 2 3 1 2 3 4 5",
    "1 2 3 1 2 3 4 5",
    "1235 1235 1235",
    "1 2 1 2 3 4 5 4 3 2 1 2 1",
    "5 4 5 4 5 2 4 3 1 1 2 4 5 1 3 4 5",
  ],
  Exercises: [
    "1 3 2 4 3 5 4 2 1",
    "1 2 1 2 3 4 3 4 4 5 4 5",
    "1 2 3 1 3 2 1",
    "4 3 2 1",
    "135 135 135 135",
    "1 2 3 1 2 3 4 1 2 3 1 2 3 4 5 4 3 2 1 3 2 1 4 3 2 1 3 2 1",
  ],
};
let miss = 0,
  fing = [],
  left = false;
const M = [
  [
    "Mary Had a Little Lamb",
    "E4 D4 C4 D4 E4 E4 E4 D4 D4 D4 E4 G4 G4",
    "3 2 1 2 3 3 3 2 2 2 3 5 5",
  ],
  [
    "Frère Jacques",
    "C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4 E4 F4 G4",
    "1 2 3 1 1 2 3 1 3 4 5 3 4 5",
  ],
  [
    "Twinkle, Twinkle",
    "C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4",
    "1 1 4 4 5 5 4 4 4 3 3 2 2 1",
  ],
  ["Jingle Bells", "E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4", "3 3 3 3 3 3 3 5 1 2 3"],
  [
    "London Bridge",
    "G4 A4 G4 F4 E4 F4 G4 D4 E4 F4 E4 F4 G4",
    "4 5 4 3 2 3 4 1 2 3 2 3 4",
  ],
  [
    "Hot Cross Buns",
    "E4 D4 C4 E4 D4 C4 C4 C4 C4 C4 D4 D4 D4 D4 E4 D4 C4",
    "3 2 1 3 2 1 1 1 1 1 2 2 2 2 3 2 1",
  ],
  [
    "Au Clair de la Lune",
    "C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4",
    "1 1 1 2 3 2 1 3 2 2 1",
  ],
  [
    "Lightly Row",
    "G4 E4 E4 F4 D4 D4 C4 D4 E4 F4 G4 G4 G4",
    "5 3 3 4 2 2 1 2 3 4 5 5 5",
  ],
  [
    "Row, Row, Row Your Boat",
    "C4 C4 C4 D4 E4 E4 D4 E4 F4 G4",
    "1 1 1 2 3 3 2 3 4 5",
  ],
  [
    "When the Saints",
    "C4 E4 F4 G4 C4 E4 F4 G4 C4 E4 F4 G4 E4 C4 E4 D4",
    "1 3 4 5 1 3 4 5 1 3 4 5 3 1 3 2",
  ],
];
function board(j) {
  let o = $("palm");
  if (!o) {
    o = document.createElement("div");
    o.id = "palm";
    $("kb").append(o);
  }
  Object.values(keys).forEach((k) => delete k.dataset.h);
  o.innerHTML = "";
  if (level == "Staff reading") return;
  const n0 = steps[j][0],
    f = +fing[j][0],
    start =
      7 * Math.floor(n0 / 12) +
      [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][n0 % 12] -
      (left ? 5 - f : f - 1);
  const ks = [1, 2, 3, 4, 5].map((n) => {
    const w = start + (left ? 5 - n : n - 1),
      k =
        keys[
          12 * Math.floor(w / 7) + [0, 2, 4, 5, 7, 9, 11][((w % 7) + 7) % 7]
        ];
    if (k) k.dataset.h = n;
    return k;
  });
  const v = ks.filter(Boolean),
    x0 = Math.min(...v.map((k) => k.offsetLeft)),
    x1 = Math.max(...v.map((k) => k.offsetLeft + k.offsetWidth));
  o.style.left = x0 + "px";
  o.style.width = x1 - x0 + "px";
  let g = "";
  (left ? [5, 4, 3, 2, 1] : [1, 2, 3, 4, 5]).forEach((n, c) => {
    const top = { 1: 34, 2: 10, 3: 2, 4: 8, 5: 22 }[n];
    g += `<rect x="${c * 20 + 2}" y="${top}" width="16" height="${90 - top}" rx="8" fill="${fing[j].includes(n) ? "#e8924a" : "#d9a583"}"/>`;
  });
  o.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">${g}<ellipse cx="50" cy="94" rx="50" ry="26" fill="#d9a583"/></svg>`;
}
let handX = null;
function hands(j = pos < 0 ? 0 : pos) {
  const read = level == "Staff reading";
  if (read && pos >= 0) j = 0;
  const wi = (n) =>
    7 * Math.floor(n / 12) + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][n % 12];
  const start = (k) =>
    wi(steps[k][0]) - (left ? 5 - fing[k][0] : fing[k][0] - 1);
  const all = steps.map((s, k) => start(k)),
    first = Math.min(...all) - 1,
    count = Math.max(9, Math.max(...all) + 6 - first),
    W = 36;
  const step = steps[j],
    use = fing[j];
  let h =
    "<style>.tap{animation:tap .8s ease-in-out infinite}@keyframes tap{50%{transform:translateY(-12px)}}@media(prefers-reduced-motion:reduce){.tap{animation:none}}</style>";
  for (let k = 0; k < count; k++) {
    const on =
      !read && step.some((n) => !N[n % 12].includes("#") && wi(n) == first + k);
    h += `<rect x="${k * W}" y="0" width="${W}" height="150" fill="${on ? "#f2b624" : "#fff"}" stroke="#333"/>`;
  }
  for (let k = 0; k < count; k++) {
    const w = first + k;
    if (![0, 1, 3, 4, 5].includes(((w % 7) + 7) % 7)) continue;
    const on = !read && step.some((n) => N[n % 12].includes("#") && wi(n) == w);
    h += `<rect x="${k * W + 25}" y="0" width="22" height="88" fill="${on ? "#f2b624" : "#1c1c22"}"/>`;
  }
  const x = (n) => (start(j) - first + (left ? 5 - n : n - 1)) * W + W / 2,
    cx = x(3),
    tips = [138, 112, 104, 112, 128];
  let g = `<ellipse cx="${cx}" cy="212" rx="66" ry="42" fill="#d9a583"/><text x="${cx}" y="228" text-anchor="middle" font-size="14" fill="#3a2015">${left ? "Left" : "Right"} hand</text>`;
  for (let n = 1; n <= 5; n++) {
    const lit = use.includes(String(n)),
      base = cx + (x(n) - cx) * 0.45;
    g += `<g class="${lit ? "tap" : ""}"><path d="M${base} 205L${x(n)} ${tips[n - 1]}" stroke="${lit ? "#e8924a" : "#d9a583"}" stroke-width="28" stroke-linecap="round"/><text x="${x(n)}" y="${tips[n - 1] - 18}" text-anchor="middle" font-size="20" font-weight="700" fill="#d40000">${n}</text><text x="${x(n)}" y="${tips[n - 1] + 9}" text-anchor="middle" font-size="17" font-weight="700" fill="#111">${read ? "" : use.includes(String(n)) ? nm(step[use.length > 1 ? use.indexOf(String(n)) : 0]).slice(0, -1) : "CDEFGAB"[(((start(j) + (left ? 5 - n : n - 1)) % 7) + 7) % 7]}</text></g>`;
  }
  $("hands").innerHTML =
    `<svg viewBox="0 0 ${count * W} 250" role="img" aria-label="Hand moving on the piano keys">${h}<g id="hand">${g}</g></svg>`;
  board(j);
  const el = $("hand"),
    from = handX === null ? 0 : handX - (cx + first * W);
  handX = cx + first * W;
  if (el.animate && from)
    el.animate(
      [{ transform: `translateX(${from}px)` }, { transform: "none" }],
      { duration: 300, easing: "ease-in-out" },
    );
}
function tip() {
  const kind = (n) =>
    (N[n % 12].includes("#")
      ? '<span class="chip bk">BLACK key</span> '
      : '<span class="chip wk">WHITE key</span> ') + nm(n);
  $("keytype").innerHTML =
    level == "Staff reading"
      ? ""
      : "Use your " +
        (left ? "left" : "right") +
        " " +
        [...fing[pos]]
          .map(
            (d) =>
              [
                "thumb",
                "index finger",
                "middle finger",
                "ring finger",
                "little finger",
              ][d - 1] +
              " (" +
              d +
              ")",
          )
          .join(", ") +
        "<br>Press " +
        steps[pos].map(kind).join(" + ") +
        (steps[pos + 1]
          ? "<br><small>After that: " +
            steps[pos + 1].map(kind).join(" + ") +
            "</small>"
          : "");
  const f = fing[pos],
    hand = left ? "left" : "right";
  hands();
  $("status").textContent =
    "Step " +
    (pos + 1) +
    " of " +
    steps.length +
    ": " +
    (level == "Staff reading"
      ? ""
      : "play " + steps[pos].map(nm).join("+") + " ") +
    "with " +
    hand +
    "-hand finger " +
    f.split("").join(", ");
}
let learned = [];
try {
  learned = JSON.parse(localStorage.getItem("keys-done")) || [];
} catch (e) {}
function score(cur) {
  const clef = left,
    base = clef ? 18 : 30;
  let h = "";
  for (let y = 50; y <= 90; y += 10)
    h += `<path d="M5 ${y}H${60 + steps.length * 36}" stroke="#17203a"/>`;
  h += `<text x="8" y="${clef ? 80 : 88}" font-size="${clef ? 40 : 52}">${clef ? "𝄢" : "𝄞"}</text>`;
  steps.forEach((s, j) => {
    const x = 65 + j * 36,
      c = j == cur ? "#c2375a" : "#17203a";
    let last = -9,
      side = 0;
    s.forEach((n) => {
      const name = nm(n),
        d = "CDEFGAB".indexOf(name[0]) + 7 * +name.slice(-1),
        y = 90 - (d - base) * 5;
      side = d - last == 1 && !side ? 11 : 0;
      last = d;
      for (let l = base - 2; l >= d; l -= 2)
        h += `<path d="M${x - 9} ${90 - (l - base) * 5}h18" stroke="#17203a"/>`;
      for (let l = base + 10; l <= d; l += 2)
        h += `<path d="M${x - 9} ${90 - (l - base) * 5}h18" stroke="#17203a"/>`;
      if (name[1] == "#")
        h += `<text x="${x - 16}" y="${y + 5}" font-size="15" style="fill:${c}">♯</text>`;
      h += `<ellipse cx="${x + side}" cy="${y}" rx="6.5" ry="4.8" style="fill:${c}"/>`;
    });
  });
  steps.forEach(
    (s, j) =>
      (h += `<text x="${65 + j * 36}" y="160" font-size="15" font-weight="700" text-anchor="middle" style="fill:#d40000">${fing[j] || ""}</text>`),
  );
  const w = 70 + steps.length * 36;
  $("score").innerHTML =
    `<svg width="${w}" viewBox="0 0 ${w} 165" role="img" aria-label="Music staff for this lesson">${h}</svg>`;
  if (cur >= 0) $("score").scrollLeft = cur * 36 - 80;
  grand(cur);
}
const E = {
  "Staff reading": [
    "Count the lines from the bottom: 1 is E, 2 is G, 3 is B, 4 is D, 5 is F. Find each note on the staff, then press that key.",
    "A space is the gap between two lines. From the bottom they spell FACE. Say the letter, then press it.",
    "Find middle C first: it has its own little line under the staff. D sits just above it.",
    "This clef is for low notes, left of middle C. Take it one note at a time and say each name aloud.",
    "Look at the next note. Did it move up, down or stay? Move your finger the same way.",
  ],
  Beginner: [
    "Look for two black keys together. The white key on their left is C. Press the one marked C4 four times, counting 1 2 3 4.",
    "Put your right thumb on C and let each next finger rest on the next key. Press one finger at a time.",
    "Play C D E with fingers 1 2 3. Slide your thumb under to F, then carry on to the high C.",
    "Keep your hand still on C to G. Play slowly, one line of the tune at a time.",
    "A chord means three keys at once. Use thumb, middle and little finger. Lift, move, press.",
  ],
  Intermediate: [
    "It is like the C scale but starts on G. Near the top, use the black key F# instead of F.",
    "Start on A and play only white keys up to the next A.",
    "Play three keys together. Between chords, move only the fingers that need to move.",
    "Play the chord notes one after another, like counting. Go slowly and evenly.",
    "Learn the first eight notes until easy, then add the last eight.",
  ],
  Advanced: [
    "This is the C scale twice without stopping. Tuck your thumb under each time you reach C or F.",
    "Like A minor, but press the black key G# just before the top A.",
    "Each chord has four keys. Learn the shapes one by one, then change slowly between them.",
    "Play up, then down. Once it is easy, mix the same notes to make your own tune.",
    "Start with E and the black key beside it, rocking two fingers. Then add the rest a few notes at a time.",
  ],
  Exercises: [
    "Go slowly and lift each finger cleanly before the next one.",
    "Rock between two keys. Keep your other fingers resting and relaxed.",
    "After finger 3 plays E, slide your thumb underneath to play F.",
    "Press the same key four times, using a different finger each time.",
    "Keep the same hand shape and move it from C to G and back.",
    "Follow the highlighted note along the staff. Higher on the staff means further right on the keyboard.",
  ],
};
function grand(cur = -1) {
  const w = 70 + steps.length * 36;
  let h = "";
  const line = (y, x1, x2) =>
    (h += `<path d="M${x1} ${y}H${x2}" stroke="#17203a"/>`);
  for (let k = 0; k < 5; k++) {
    line(20 + k * 10, 5, w - 5);
    line(100 + k * 10, 5, w - 5);
  }
  h += `<path d="M5 20V140M${w - 5} 20V140" stroke="#17203a"/><text x="8" y="58" font-size="52">𝄞</text><text x="8" y="130" font-size="40">𝄢</text>`;
  steps.forEach((s, j) => {
    const x = 65 + j * 36;
    let last = -9,
      side = 0;
    s.forEach((n) => {
      const name = nm(n),
        d = "CDEFGAB".indexOf(name[0]) + 7 * +name.slice(-1),
        top = d >= 28,
        base = top ? 30 : 18,
        b = top ? 60 : 140,
        at = (v) => b - (v - base) * 5,
        y = at(d);
      side = d - last == 1 && !side ? 11 : 0;
      last = d;
      for (let l = base - 2; l >= d; l -= 2) line(at(l), x - 9, x + 9);
      for (let l = base + 10; l <= d; l += 2) line(at(l), x - 9, x + 9);
      if (name[1] == "#")
        h += `<text x="${x - 16}" y="${y + 5}" font-size="15">♯</text>`;
      h += `<ellipse cx="${x + side}" cy="${y}" rx="6.5" ry="4.8" style="fill:${j == cur ? "#c2375a" : "#17203a"}"/>`;
    });
    if (level != "Staff reading")
      h += `<text x="${x}" y="172" font-size="10" text-anchor="middle">${s.map((n) => nm(n).slice(0, -1)).join("")}</text>`;
  });
  steps.forEach((s, j) => {
    const x = 65 + j * 36,
      f = fing[j] || "",
      w2 = f.length * 8 + 14;
    if (j == cur)
      h += `<rect x="${x - 9}" y="-6" width="18" height="168" rx="9" fill="#9b1d3a" opacity=".22"/>`;
    if (f)
      h += `<rect x="${x - w2 / 2}" y="-34" width="${w2}" height="22" rx="11" style="fill:#9b1d3a"/><text x="${x}" y="-18" font-size="14" font-weight="700" text-anchor="middle" style="fill:#fff">${f}</text>`;
  });
  $("full").innerHTML =
    `<svg width="${w}" viewBox="0 -38 ${w} 220" role="img" aria-label="Full staff for this lesson">${h}</svg>`;
  if (cur >= 0) $("full").scrollLeft = cur * 36 - 120;
}
let level = "Staff reading",
  i = 0,
  steps = [],
  pos = -1,
  got = new Set(),
  timers = [],
  oct = 0,
  ac;
const $ = (id) => document.getElementById(id),
  keys = {};
for (let n = 48; n <= 84; n++) {
  const b = document.createElement("button"),
    black = N[n % 12].includes("#");
  b.className = "k " + (black ? "b" : "w");
  b.setAttribute("aria-label", nm(n));
  if (!black) b.textContent = nm(n);
  b.onpointerdown = () => press(n);
  b.onclick = (e) => {
    if (!e.detail) press(n);
  };
  $("kb").append(b);
  keys[n] = b;
}
let quiet = false,
  busy = 0;
function sound(n) {
  if (quiet) return;
  busy = Date.now() + 1300;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume();
  const t = ac.currentTime,
    g = ac.createGain();
  g.connect(ac.destination);
  g.gain.setValueAtTime(0.18, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
  [1, 2].forEach((h) => {
    const o = ac.createOscillator();
    o.type = h == 1 ? "triangle" : "sine";
    o.frequency.value = 440 * 2 ** ((n - 69) / 12) * h;
    o.connect(g);
    o.start(t);
    o.stop(t + 1.2);
  });
}
function flash(n) {
  sound(n);
  keys[n].classList.add("down");
  setTimeout(() => keys[n].classList.remove("down"), 220);
}
function hint(a) {
  if (level == "Staff reading") a = [];
  Object.values(keys).forEach((k) => k.classList.remove("hint"));
  (a || []).forEach((n, k) => {
    const f = fing[pos];
    keys[n].dataset.f = f[a.length > 1 ? k : 0];
    keys[n].classList.add("hint");
  });
  if (a && a.length && $("sc").scrollTo)
    $("sc").scrollTo({
      left: keys[a[0]].offsetLeft - $("sc").clientWidth / 2,
      behavior: "smooth",
    });
}
function stop() {
  endRun();
  timers.forEach(clearTimeout);
  timers = [];
  $("keytype").textContent = "";
  pos = -1;
  got.clear();
  hint();
  if (steps.length) score(-1);
  $("status").textContent = "";
}
function press(n) {
  flash(n);
  if (run) {
    run.press(n);
    return;
  }
  if (pos < 0) return;
  const s = steps[pos];
  if (!s.includes(n)) {
    miss++;
    note(s[0], 1);
    fx(false);
    $("status").textContent =
      nm(n) +
      " is not it. " +
      (level == "Staff reading"
        ? "Check the staff again."
        : "Find the yellow key.");
    return;
  }
  got.add(n);
  fx(true);
  keys[n].classList.remove("hint");
  if (got.size < s.length) return;
  got.clear();
  pos++;
  if (pos == steps.length) {
    pos = -1;
    score(-1);
    $("keytype").textContent = "";
    $("status").textContent =
      "Complete with " +
      miss +
      " wrong notes. Aim for zero, then try the Lesson exercise and Practice song.";
    speak("Well done! You finished. Wrong notes: " + miss, 4000);
  } else {
    score(pos);
    hint(steps[pos]);
    tip();
  }
}
function btn(p, t, on, f) {
  const b = document.createElement("button");
  b.textContent = t;
  b.setAttribute("aria-pressed", on);
  b.onclick = f;
  $(p).append(b);
}
function show() {
  stop();
  $("levels").innerHTML = $("lessons").innerHTML = "";
  Object.keys(L).forEach((l) =>
    btn("levels", l, l == level, () => {
      level = l;
      i = 0;
      show();
    }),
  );
  L[level].forEach((x, j) =>
    btn("lessons", (learned.includes(x[0]) ? "✓ " : "") + x[0], j == i, () => {
      i = j;
      show();
    }),
  );
  const [t, d, s] = L[level][i];
  steps = q(s);
  fing = F[level][i].split(" ");
  left = !!L[level][i][3];
  hands();
  score(-1);
  grand();
  $("easy").textContent = E[level][i];
  $("title").textContent = t;
  $("text").textContent = d;
  $("notes").textContent =
    level == "Staff reading"
      ? "Press Practise and read each note from the staff."
      : "Notes: " +
        steps
          .map((a, j) => a.map(nm).join("+") + " (" + fing[j] + ")")
          .join("  ") +
        ". Numbers in brackets are fingers: 1 thumb, 2 index, 3 middle, 4 ring, 5 little.";
  $("done").textContent = learned.includes(t) ? "Learned ✓" : "Mark as learned";
  $("progress").textContent =
    learned.length +
    " of " +
    Object.values(L).flat().length +
    " lessons learned";
  $("sc").scrollLeft = keys[steps[0][0]].offsetLeft - 60;
}
$("listen").onclick = () => {
  stop();
  steps.forEach((s, j) =>
    timers.push(
      setTimeout(() => {
        score(j);
        hands(j);
        s.forEach(flash);
      }, j * 900),
    ),
  );
};
$("exit").onclick = () => {
  document.body.classList.remove("practising");
  stop();
};
$("practise").onclick = () => {
  document.body.classList.add("practising");
  stop();
  miss = 0;
  pos = 0;
  score(0);
  hint(steps[0]);
  tip();
  $("sc").scrollLeft = keys[steps[0][0]].offsetLeft - 60;
};
$("done").onclick = () => {
  const t = L[level][i][0];
  if (!learned.includes(t)) learned.push(t);
  try {
    localStorage.setItem("keys-done", JSON.stringify(learned));
  } catch (e) {}
  show();
};
$("next").onclick = () => {
  const names = Object.keys(L);
  if (++i >= L[level].length) {
    level = names[(names.indexOf(level) + 1) % names.length];
    i = 0;
  }
  show();
};
$("prev").onclick = () => {
  const names = Object.keys(L);
  if (--i < 0) {
    level = names[(names.indexOf(level) + names.length - 1) % names.length];
    i = L[level].length - 1;
  }
  show();
};
$("midi").onclick = async () => {
  const say = (t) => ($("midistate").textContent = t);
  if (!navigator.requestMIDIAccess) {
    say(
      "This browser cannot connect a keyboard. Use Chrome or Edge on a computer.",
    );
    return;
  }
  try {
    const access = await navigator.requestMIDIAccess();
    const link = () => {
      const inputs = [...access.inputs.values()];
      inputs.forEach(
        (d) =>
          (d.onmidimessage = (e) => {
            const [type, n, speed] = e.data;
            if ((type & 240) != 144 || !speed) return;
            if (keys[n]) press(n);
            else say("That key is outside the screen range (C3 to C6).");
          }),
      );
      say(
        inputs.length
          ? "Connected: " + inputs.map((d) => d.name).join(", ")
          : "No keyboard found. Check the USB cable and that the keyboard is on.",
      );
    };
    access.onstatechange = link;
    link();
  } catch (err) {
    say(
      "Connection was blocked. Open the site with Live Server in Chrome or Edge and allow MIDI.",
    );
  }
};
$("mic").onclick = async () => {
  const say = (t) => ($("midistate").textContent = t);
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: true,
      },
    });
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    await ac.resume();
    const an = ac.createAnalyser();
    an.fftSize = 2048;
    ac.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    let prev = 0,
      cand = 0,
      count = 0,
      last = 0,
      armed = true;
    $("mic").disabled = true;
    say("Microphone on. Play one note at a time.");
    setInterval(() => {
      an.getFloatTimeDomainData(buf);
      const level = Math.sqrt(buf.reduce((a, v) => a + v * v, 0) / buf.length);
      if (level < 0.003 || level > prev * 1.6) armed = true;
      prev = level;
      if (level < 0.003 || Date.now() < busy) {
        count = 0;
        return;
      }
      const n = pitch(buf, ac.sampleRate);
      if (n != cand) {
        cand = n;
        count = 1;
        return;
      }
      if (++count < 3 || !keys[n] || (n == last && !armed)) return;
      last = n;
      armed = false;
      say("Heard " + nm(n));
      quiet = true;
      press(n);
      quiet = false;
    }, 50);
  } catch (err) {
    say(
      "Microphone unavailable. Open the site with Live Server and allow microphone access.",
    );
  }
};
function pitch(b, rate) {
  const size = 1024,
    min = Math.floor(rate / 1100),
    max = Math.min(Math.ceil(rate / 125), b.length - size);
  let sum = 0,
    found = 0;
  const d = [1];
  for (let t = 1; t <= max; t++) {
    let x = 0;
    for (let j = 0; j < size; j++) x += (b[j] - b[j + t]) ** 2;
    sum += x;
    d[t] = (x * t) / (sum || 1);
  }
  for (let t = min; t < max; t++)
    if (d[t] < 0.15) {
      while (t + 1 < max && d[t + 1] < d[t]) t++;
      found = t;
      break;
    }
  if (!found) return 0;
  const a = d[found - 1],
    c = d[found + 1],
    m2 = a - 2 * d[found] + c,
    exact = found + (m2 ? (a - c) / (2 * m2) : 0);
  return Math.round(69 + 12 * Math.log2(rate / exact / 440));
}

$("drill").onclick = () => {
  stop();
  const lesson = L[level][i],
    base = q(lesson[2]),
    f = F[level][i].split(" ");
  steps = base.concat(base.slice(0, -1).reverse());
  fing = f.concat(f.slice(0, -1).reverse());
  left = !!lesson[3];
  score(-1);
  grand();
  hands(0);
  $("title").textContent = "Exercise: " + lesson[0];
  $("easy").textContent = "Play forwards, then backwards, slowly and evenly.";
  $("text").textContent = "Extra practice using the notes of this lesson.";
  $("notes").textContent =
    level == "Staff reading"
      ? "Read each note from the staff."
      : steps
          .map((a, j) => a.map(nm).join("+") + " (" + fing[j] + ")")
          .join("  ");
  $("sc").scrollLeft = keys[steps[0][0]].offsetLeft - 60;
  $("practise").onclick();
};
$("melody").onclick = () => {
  stop();
  const [name, s, f] = M[(Object.keys(L).indexOf(level) * 5 + i) % M.length];
  steps = q(s);
  fing = f.split(" ");
  left = false;
  score(-1);
  grand();
  hands();
  $("title").textContent = "Melody: " + name;
  $("easy").textContent =
    "Right thumb on middle C. Listen first, then practise slowly.";
  $("text").textContent = "A tune to finish this lesson.";
  $("notes").textContent =
    level == "Staff reading"
      ? "Read each note from the staff."
      : steps.map((a, j) => nm(a[0]) + " (" + fing[j] + ")").join("  ");
  $("sc").scrollLeft = keys[steps[0][0]].offsetLeft - 60;
  $("practise").onclick();
};
let run = null,
  weak = {};
try {
  weak = JSON.parse(localStorage.getItem("keys-weak")) || {};
} catch (e) {}
function note(n, d) {
  weak[n] = Math.max(0, (weak[n] || 0) + d);
  try {
    localStorage.setItem("keys-weak", JSON.stringify(weak));
  } catch (e) {}
}
function speak(t, wait = 800) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "en-US";
  u.rate = 0.95;
  busy = Date.now() + wait;
  speechSynthesis.resume();
  speechSynthesis.speak(u);
}
let unlocked = false;
document.addEventListener(
  "click",
  () => {
    if (unlocked || !window.speechSynthesis) return;
    unlocked = true;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  },
  true,
);
$("voicetest").onclick = () => {
  if (!window.speechSynthesis) {
    $("midistate").textContent =
      "This browser has no voice. Open the link in Safari or Chrome.";
    return;
  }
  speak("The voice is working");
  $("midistate").textContent =
    "If you hear nothing, turn up the media volume and turn off silent mode.";
};
function fx(ok) {
  speak(ok ? "Good" : "Try again");
}
function draw(list, f = []) {
  const bass = left || list.every((s) => s.every((n) => n < 60)),
    base = bass ? 18 : 30,
    at = (d) => 96 - (d - base) * 7;
  const line = (y, a, b, w = 2) =>
    `<path d="M${a} ${y}H${b}" stroke="#17203a" stroke-width="${w}"/>`;
  let h = "",
    g = "";
  for (let k = 0; k < 5; k++) h += line(40 + k * 14, 0, 900);
  list.forEach((s, j) => {
    const x = 100 + j * 80,
      ds = s.map((n) => {
        const name = nm(n);
        return {
          d: "CDEFGAB".indexOf(name[0]) + 7 * +name.slice(-1),
          sharp: name[1] == "#",
        };
      });
    let m = "";
    ds.forEach(({ d, sharp }) => {
      for (let l = base - 2; l >= d; l -= 2) m += line(at(l), x - 15, x + 15);
      for (let l = base + 10; l <= d; l += 2) m += line(at(l), x - 15, x + 15);
      if (sharp)
        m += `<text x="${x - 26}" y="${at(d) + 7}" font-size="20">♯</text>`;
      m += `<ellipse cx="${x}" cy="${at(d)}" rx="10" ry="7" transform="rotate(-20 ${x} ${at(d)})"/>`;
    });
    const lo = Math.min(...ds.map((o) => o.d)),
      hi = Math.max(...ds.map((o) => o.d)),
      up = lo + hi < 2 * (base + 4),
      sx = up ? x + 9 : x - 9;
    m += `<path d="M${sx} ${at(up ? lo : hi)}L${sx} ${at(up ? hi : lo) + (up ? -44 : 44)}" stroke-width="2.5" style="stroke:currentColor"/>`;
    const t = f[j] || "",
      w = Math.max(30, t.length * 12 + 14);
    if (t)
      m += `<rect x="${x - w / 2}" y="-32" width="${w}" height="30" rx="15" fill="#9b1d3a"/><text x="${x}" y="-11" font-size="18" font-weight="700" text-anchor="middle" style="fill:#fff">${t}</text>`;
    g += `<g id="s${j}" fill="#17203a" color="#17203a">${m}</g>`;
  });
  $("run").innerHTML =
    `<svg viewBox="0 -40 600 220" width="100%" height="100%">${h}<g id="mv">${g}</g><rect x="-600" y="10" width="660" height="140" fill="#fff"/>${[0, 1, 2, 3, 4].map((k) => line(40 + k * 14, 0, 60)).join("")}<text x="4" y="${bass ? 84 : 94}" font-size="${bass ? 58 : 72}">${bass ? "𝄢" : "𝄞"}</text><rect x="91" y="-40" width="18" height="215" rx="9" fill="#9b1d3a" opacity=".25"/></svg>`;
}
function endRun() {
  if (!run) return;
  cancelAnimationFrame(run.raf);
  clearInterval(run.timer);
  run = null;
  document.body.classList.remove("running", "working");
  Object.values(keys).forEach((k) => k.classList.remove("hint"));
}
function openRun(title) {
  stop();
  document.body.classList.add("practising", "running");
  $("title").textContent = title;
}
const say = (t) => ($("status").textContent = t);
function guide(j) {
  Object.values(keys).forEach((k) => k.classList.remove("hint"));
  if (level == "Staff reading" || !steps[j]) return;
  board(j);
  steps[j].forEach((n, k) => {
    keys[n].dataset.f = fing[j][k] || fing[j][0];
    keys[n].classList.add("hint");
  });
  if ($("sc").scrollTo)
    $("sc").scrollTo({
      left: keys[steps[j][0]].offsetLeft - $("sc").clientWidth / 2,
      behavior: "smooth",
    });
}
$("scrolling").onclick = () => {
  const list = steps.slice(),
    beat = 60000 / +$("bpm").value;
  openRun("Scrolling staff");
  draw(list, fing);
  let t0 = performance.now() + 4 * beat,
    held = 0,
    hits = 0,
    wrong = 0,
    shown = -1;
  const done = [],
    got = new Set(),
    now = () => ((held || performance.now()) - t0) / beat;
  const mark = (j, ok) => {
    done[j] = true;
    const el = $("s" + j);
    el.setAttribute("fill", ok ? "#1a7f37" : "#d40000");
    el.setAttribute("color", ok ? "#1a7f37" : "#d40000");
    note(list[j][0], ok ? -1 : 1);
    if (ok) hits++;
  };
  run = {
    press(n) {
      if (held) return;
      let j = 0;
      while (done[j]) j++;
      if (!list[j] || now() < j - 0.45) return;
      if (!list[j].includes(n)) {
        wrong++;
        note(list[j][0], 1);
        return fx(false);
      }
      got.add(n);
      fx(true);
      if (got.size == list[j].length) {
        got.clear();
        mark(j, true);
      }
    },
    pause() {
      if (held) {
        t0 += performance.now() - held;
        held = 0;
        $("pause").textContent = "❚❚";
        tick();
      } else {
        held = performance.now();
        cancelAnimationFrame(run.raf);
        $("pause").textContent = "▶";
      }
    },
  };
  const tick = () => {
    let j = 0;
    while (done[j]) j++;
    if (j < list.length && now() > j) t0 = performance.now() - j * beat;
    const t = now();
    $("mv").setAttribute("transform", `translate(${-t * 80} 0)`);
    if (j != shown) {
      shown = j;
      guide(j);
    }
    if (t > list.length) {
      say("Finished: " + list.length + " notes, wrong keys: " + wrong + ".");
      speak("Well done! You finished. Wrong keys: " + wrong, 4000);
      return;
    }
    run.raf = requestAnimationFrame(tick);
  };
  $("pause").textContent = "❚❚";
  say("The music waits at the bar until you play the right key.");
  tick();
};
$("pause").onclick = () => run && run.pause && run.pause();
$("workout").onclick = () => {
  openRun("5-minute workout");
  document.body.classList.add("working");
  const pool = [];
  for (let n = 48; n <= 79; n++) if (!N[n % 12].includes("#")) pool.push(n);
  const end = Date.now() + 300000;
  let cur,
    right = 0,
    wrong = 0;
  const next = () => {
    const list = pool.filter((n) => n != cur),
      w = list.map((n) => 1 + 4 * (weak[n] || 0));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    cur = list.find((n, k) => (r -= w[k]) < 0);
    draw([[cur]]);
  };
  const clock = () => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    $("keytype").textContent =
      "Time left " +
      Math.floor(s / 60) +
      ":" +
      String(s % 60).padStart(2, "0") +
      " · correct " +
      right +
      " · wrong " +
      wrong;
    if (!s) {
      clearInterval(run.timer);
      run.over = true;
      say("Workout complete.");
      speak("Well done! Your five minute workout is complete.", 4000);
    }
  };
  run = {
    press(n) {
      if (this.over) return;
      if (n == cur) {
        fx(true);
        right++;
        note(cur, -1);
        say("Correct: " + nm(n));
        next();
      } else {
        fx(false);
        wrong++;
        note(cur, 1);
        say("You played " + nm(n) + ". The staff shows " + nm(cur) + ".");
      }
      clock();
    },
  };
  run.timer = setInterval(clock, 1000);
  say("Play the note on the staff.");
  next();
  clock();
};
show();