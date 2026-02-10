const MORSE = {
  a: ".-",
  b: "-...",
  c: "-.-.",
  d: "-..",
  e: ".",
  f: "..-.",
  g: "--.",
  h: "....",
  i: "..",
  j: ".---",
  k: "-.-",
  l: ".-..",
  m: "--",
  n: "-.",
  o: "---",
  p: ".--.",
  q: "--.-",
  r: ".-.",
  s: "...",
  t: "-",
  u: "..-",
  v: "...-",
  w: ".--",
  x: "-..-",
  y: "-.--",
  z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  ":": "---...",
  ";": "-.-.-.",
  "'": ".----.",
  '"': ".-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "+": ".-.-.",
  "-": "-....-",
  "=": "-...-",
  "/": "-..-.",
  "@": ".--.-.",
};

const REVERSE = Object.fromEntries(
  Object.entries(MORSE).map((e) => [e[1], e[0]]),
);

function isMaiSa(text) {
  return /^[\\\/|sa^]+$/.test(text) && text.includes("sa");
}

function autoProcess() {
  const v = input.value.trim();
  output.value = v ? (isMaiSa(v) ? decode(v) : encode(v)) : "";
}

function encode(text) {
  let res = [];
  for (let c of text) {
    if (c === " ") {
      res.push("sasa");
      continue;
    }
    let upper = c === c.toUpperCase() && /[A-Z]/.test(c);
    c = c.toLowerCase();
    if (!MORSE[c]) continue;
    let m = MORSE[c]
      .split("")
      .map((x) => (x === "." ? "\\" : "/"))
      .join("|");
    res.push((upper ? "^" : "") + m);
  }
  return res.join("sa");
}

function decode(text) {
  let out = "",
    caps = false;
  for (let part of text.split("sa")) {
    if (part === "") {
      out += " ";
      continue;
    }
    if (part.startsWith("^")) {
      caps = true;
      part = part.slice(1);
    }
    let m = part
      .split("|")
      .map((x) => (x == "\\" ? "." : "-"))
      .join("");
    let ch = REVERSE[m] || "";
    out += caps ? ch.toUpperCase() : ch;
    caps = false;
  }
  return out;
}

function copyOutput() {
  output.select();
  document.execCommand("copy");
  alert("Output berhasil disalin");
}

function clearAll() {
  input.value = "";
  output.value = "";
}
