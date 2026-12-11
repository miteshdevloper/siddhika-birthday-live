const $ = (selector) => document.querySelector(selector);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const tea = [
  "Word on the street is... Siddhika is kind of a big deal.",
  "BREAKING: local girl is loved by literally everyone. Sources say: obviously.",
  "A reliable source confirms the group chat is 73% better when Siddhika is online.",
  "Exclusive: the best stories somehow always start with, “Okay, so Siddhika said…”",
  "Rumour has it she can make a whole room laugh without even trying.",
  "Insiders say her sibling thinks she's the absolute best. Insiders are correct."
];

const compliments = [
  "You make being effortlessly cool look way too easy.",
  "You have the rare superpower of making people feel like they belong.",
  "Your laugh could fix a bad day in approximately three seconds.",
  "You're the kind of sister people wish they had.",
  "The world is genuinely more fun because you're in it.",
  "Your personality deserves its own fan club. I'd be president.",
  "You don't just bring good energy. You ARE the good energy."
];

function setupShuffle(buttonId, resultId, labelId, items, prefix) {
  let current = 0;
  const button = $(buttonId);
  const result = $(resultId);
  const label = $(labelId);
  button.addEventListener("click", () => {
    current = (current + 1) % items.length;
    result.textContent = items[current];
    label.textContent = `${prefix} // NO. ${String(current + 1).padStart(3, "0")}`;
    const box = result.closest(".result-box");
    box.classList.remove("is-changing");
    void box.offsetWidth;
    box.classList.add("is-changing");
  });
}
setupShuffle("#teaButton", "#teaResult", "#teaLabel", tea, "TOP SECRET");
setupShuffle("#complimentButton", "#complimentResult", "#complimentLabel", compliments, "COMPLIMENT");

const chapters = [
  { year: 2012, age: 0, title: "The world got lucky.", copy: "December 10: Siddhika arrives, and the universe gains its favourite plot twist." },
  { year: 2013, age: 1, title: "Tiny, mighty, iconic.", copy: "One whole year of being adorable. The origin story was already looking pretty legendary." },
  { year: 2014, age: 2, title: "Little star energy.", copy: "Two years old, and somehow already the main character of every room." },
  { year: 2015, age: 3, title: "Triple the sparkle.", copy: "Three candles, infinite cuteness. The birthday magic was getting stronger." },
  { year: 2016, age: 4, title: "Four-ever a favourite.", copy: "Officially four. Unofficially the reason everyone had a bigger smile." },
  { year: 2017, age: 5, title: "High-five, superstar.", copy: "Five years in and the cool-sister era was only just warming up." },
  { year: 2018, age: 6, title: "Six out of six.", copy: "A+ at being Siddhika. No homework required, just maximum good vibes." },
  { year: 2019, age: 7, title: "Lucky number seven.", copy: "Seven years of making ordinary days feel a little more special." },
  { year: 2020, age: 8, title: "Eight and so great.", copy: "A whole new level unlocked: extra personality, extra laughs, extra love." },
  { year: 2021, age: 9, title: "Nine lives of fun.", copy: "The cat agrees: this chapter deserved approximately nine rounds of applause." },
  { year: 2022, age: 10, title: "Double digits, baby.", copy: "TEN! A major milestone for a very major person. Cue the confetti." },
  { year: 2023, age: 11, title: "Eleven out of ten.", copy: "The rating was never going to fit on a normal scale anyway." },
  { year: 2024, age: 12, title: "A dozen reasons to smile.", copy: "And honestly, we could write a dozen more. You make life sweeter." },
  { year: 2025, age: 13, title: "Teenage superstar.", copy: "Thirteen looks good on you. The world was not ready for this level of cool." },
  { year: 2026, age: 14, title: "Fourteen & unforgettable.", copy: "December 10, 2026. Your newest chapter is here, and it's going to be your best one yet. Happy birthday, top sis! ♡" }
];

let chapterIndex = 0;
let flipped = false;
let quizSolved = false;
const flipCard = $("#flipCard");
const track = $("#yearTrack");
const catGifs = ["assets/cat-walk.gif", "assets/cat-jump.gif", "assets/cat-sit.gif", "assets/cat-sleep.gif"];
const dogGifs = ["assets/dog-sit.gif", "assets/dog-walk.gif", "assets/dog-jump.gif", "assets/dog-sleep.gif"];
chapters.forEach(({ year }) => {
  const pill = document.createElement("span");
  pill.className = "year-pill";
  pill.textContent = year;
  track.appendChild(pill);
});
function renderChapter() {
  const chapter = chapters[chapterIndex];
  flipCard.classList.remove("flipped");
  flipped = false;
  flipCard.setAttribute("aria-pressed", "false");
  flipCard.setAttribute("aria-label", `Flip the age ${chapter.age} card to reveal its message`);
  $(".flip-age").textContent = String(chapter.age).padStart(2, "0");
  $(".flip-year").textContent = chapter.year;
  $("#backYear").textContent = `${chapter.year} / AGE ${chapter.age}`;
  $("#backTitle").textContent = chapter.title;
  $("#backCopy").textContent = chapter.copy;
  $("#frontPet").src = chapterIndex % 2 ? dogGifs[chapterIndex % dogGifs.length] : catGifs[chapterIndex % catGifs.length];
  $("#backPet").src = chapterIndex % 2 ? catGifs[(chapterIndex + 1) % catGifs.length] : dogGifs[(chapterIndex + 1) % dogGifs.length];
  $("#chapterCounter").textContent = `CHAPTER ${String(chapterIndex + 1).padStart(2, "0")} / 15`;
  $("#progressBar").style.width = `${(chapterIndex + 1) / chapters.length * 100}%`;
  $("#prevChapter").disabled = chapterIndex === 0;
  $("#nextChapter").disabled = true;
  track.querySelectorAll(".year-pill").forEach((pill, index) => {
    pill.classList.toggle("active", index === chapterIndex);
    pill.classList.toggle("visited", index < chapterIndex);
  });
  $("#flipbookStatus").textContent = `Chapter ${chapterIndex + 1} of 15. Tap the card to reveal the message.`;
}
renderChapter();
flipCard.addEventListener("click", () => {
  if (!quizSolved) {
    $("#flipbookStatus").textContent = "First, solve the very important question above!";
    $("#quiz").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
    return;
  }
  flipped = !flipped;
  flipCard.classList.toggle("flipped", flipped);
  flipCard.setAttribute("aria-pressed", String(flipped));
  flipCard.setAttribute("aria-label", flipped
    ? `Age ${chapters[chapterIndex].age}: ${chapters[chapterIndex].title} Flip back to see the year`
    : `Flip the age ${chapters[chapterIndex].age} card to reveal its message`);
  $("#nextChapter").disabled = !flipped || chapterIndex === chapters.length - 1;
  $("#flipbookStatus").textContent = flipped
    ? (chapterIndex === chapters.length - 1 ? "All 14 years unlocked. Happy birthday, Siddhika! ♡" : "Chapter unlocked! Go to the next one, or flip back.")
    : "Tap the card to reveal the message.";
  if (flipped && chapterIndex === chapters.length - 1) celebrate();
});
$("#prevChapter").addEventListener("click", () => {
  if (chapterIndex > 0) { chapterIndex--; renderChapter(); }
});
$("#nextChapter").addEventListener("click", () => {
  if (flipped && chapterIndex < chapters.length - 1) { chapterIndex++; renderChapter(); }
});

const wrongReplies = [
  "That button said “nope” and ran away. Try again.",
  "Siddhika, be serious. The button literally dodged you.",
  "Wrong answer detected. Button has left the chat.",
  "That choice is currently unavailable due to... reasons."
];
let wrongCount = 0;
document.querySelectorAll(".runaway-answer").forEach((button, buttonIndex) => {
  button.addEventListener("click", () => {
    const positions = buttonIndex === 0
      ? [[-13, -20, -12], [13, 12, 9], [-8, 15, -8], [12, -17, 7]]
      : [[13, -18, 10], [-12, 13, -9], [6, -15, 12], [-12, 16, -8]];
    const [x, y, tilt] = positions[wrongCount % positions.length];
    button.style.setProperty("--x", `${x}px`);
    button.style.setProperty("--y", `${y}px`);
    button.style.setProperty("--tilt", `${tilt}deg`);
    button.classList.remove("dodging");
    void button.offsetWidth;
    button.classList.add("dodging");
    $("#quizResponse").textContent = wrongReplies[wrongCount % wrongReplies.length];
    wrongCount++;
  });
});
$("#miteshAnswer").addEventListener("click", () => {
  if (quizSolved) return;
  quizSolved = true;
  $("#quizResponse").textContent = "Correct! The only answer this extremely unbiased quiz accepts.";
  $("#quizWin").hidden = false;
  $("#flipbookStatus").textContent = "Unlocked! Tap the card to begin the birthday time machine.";
  celebrate();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const envelopeDialog = $("#envelopeDialog");
const envelopeStage = $("#envelopeStage");
const sealButton = $("#openEnvelope");
const readLetterButton = $("#readLetter");
const letterDialog = $("#letterDialog");
let envelopeTimer;
$("#letterButton").addEventListener("click", () => envelopeDialog.showModal());
sealButton.addEventListener("click", () => {
  if (envelopeStage.classList.contains("open")) return;
  envelopeStage.classList.add("open");
  sealButton.disabled = true;
  $("#envelopeInstruction").textContent = "The seal is broken... a little note is waiting inside.";
  envelopeTimer = setTimeout(() => {
    if (envelopeDialog.open) {
      readLetterButton.disabled = false;
      readLetterButton.focus();
    }
  }, reducedMotion.matches ? 0 : 1050);
});
$("#closeEnvelope").addEventListener("click", () => envelopeDialog.close());
envelopeDialog.addEventListener("click", event => {
  if (event.target === envelopeDialog) envelopeDialog.close();
});
envelopeDialog.addEventListener("close", () => {
  clearTimeout(envelopeTimer);
  envelopeStage.classList.remove("open");
  readLetterButton.disabled = true;
  sealButton.disabled = false;
  $("#envelopeInstruction").textContent = "Tap the heart seal to open your letter.";
});
readLetterButton.addEventListener("click", () => {
  envelopeDialog.close();
  letterDialog.showModal();
});
$("#closeLetter").addEventListener("click", () => letterDialog.close());
letterDialog.addEventListener("click", (event) => {
  if (event.target === letterDialog) letterDialog.close();
});

let toastTimeout;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function celebrate() {
  if (reducedMotion.matches) {
    showToast("Happy birthday, Siddhika! You're so loved ♡");
    return;
  }
  const layer = $("#confettiLayer");
  const colors = ["#f1b0ac", "#e8d580", "#c6d982", "#e9878f", "#fff1d4", "#b080b4"];
  for (let i = 0; i < 95; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--left", `${Math.random() * 100}%`);
    piece.style.setProperty("--delay", `${Math.random() * 0.7}s`);
    piece.style.setProperty("--duration", `${2.5 + Math.random() * 2}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 340}px`);
    piece.style.setProperty("--rotate", `${Math.random() * 360}deg`);
    piece.style.setProperty("--color", colors[i % colors.length]);
    piece.style.width = `${6 + Math.random() * 9}px`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 5400);
  }
}

const candles = [...document.querySelectorAll(".candle")];
const blowButton = $("#blowButton");
const cakeStatus = $("#cakeStatus");
const finaleDialog = $("#finaleDialog");
let completed = false;
function extinguish(candle) {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out");
  candle.setAttribute("aria-label", `Candle ${Number(candle.dataset.candle) + 1} is out`);
  candle.disabled = true;
  const remaining = candles.filter((item) => !item.classList.contains("out")).length;
  if (remaining === 0) {
    completed = true;
    cakeStatus.textContent = "Wish granted. Happiest birthday, Siddhika! ♡";
    blowButton.firstChild.textContent = "Light them again ";
    celebrate();
    playFinaleFanfare();
    setTimeout(() => { if (!finaleDialog.open && completed) finaleDialog.showModal(); }, reducedMotion.matches ? 0 : 650);
  } else {
    cakeStatus.textContent = `${remaining} ${remaining === 1 ? "little wish" : "little wishes"} waiting for you.`;
  }
}
candles.forEach((candle) => candle.addEventListener("click", () => extinguish(candle)));
blowButton.addEventListener("click", () => {
  if (completed) {
    candles.forEach((candle) => {
      candle.classList.remove("out");
      candle.disabled = false;
      candle.setAttribute("aria-label", `Blow out candle ${Number(candle.dataset.candle) + 1}`);
    });
    completed = false;
    blowButton.firstChild.textContent = "Blow out the candles ";
    cakeStatus.textContent = "3 little wishes waiting for you.";
  } else {
    candles.forEach(extinguish);
  }
});
$("#confettiButton").addEventListener("click", celebrate);
$("#closeFinale").addEventListener("click", () => {
  finaleDialog.close();
  if (completed) blowButton.click();
});
finaleDialog.addEventListener("click", event => {
  if (event.target === finaleDialog) finaleDialog.close();
});

$("#shareButton").addEventListener("click", async () => {
  const shareData = {
    title: "The Siddhika Issue — Happy Birthday!",
    text: "A little birthday surprise for the one and only Siddhika ♡",
    ...(location.protocol.startsWith("http") ? { url: location.href.split("#")[0] } : {})
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareData.url || shareData.text);
      showToast(shareData.url ? "Link copied! Send it to someone who loves Siddhika." : "Birthday message copied!");
    } else {
      showToast("Share this page with someone who loves Siddhika ♡");
    }
  } catch (error) {
    if (error.name !== "AbortError") showToast("Couldn't share just yet — you can copy this page's link instead.");
  }
});

const soundButton = $("#soundButton");
const momentVideo = $("#momentVideo");
let audioContext;
let musicTimer;
let musicWanted = false;
let musicPending = false;
let musicManuallyMuted = false;
let noteIndex = 0;
const melody = [392,392,440,392,523.25,493.88,null,392,392,440,392,587.33,523.25,null,392,392,784,659.25,523.25,493.88,440,null,698.46,698.46,659.25,523.25,587.33,523.25,null,null,null,null];
const chords = [[261.63,329.63,392],[196,246.94,392],[174.61,220,349.23],[261.63,329.63,392]];
function playTone(frequency, start, duration, peak, type = "sine", attack = .04) {
  if (!audioContext || audioContext.state !== "running") return;
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(peak, start + attack);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(volume).connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + .03);
}
function playScoreStep() {
  if (!audioContext || audioContext.state !== "running") return;
  const now = audioContext.currentTime + .02;
  const phase = noteIndex % melody.length;
  const chord = chords[Math.floor(phase / 8)];
  if (phase % 8 === 0) {
    chord.forEach((frequency) => playTone(frequency, now, 3.28, .009, "sine", .35));
    playTone(chord[0] / 2, now, 2.5, .018, "triangle", .12);
    playTone(chord[2] * 2, now, .92, .017, "sine", .03);
  }
  if (melody[phase]) {
    playTone(melody[phase], now, .37, .051, "sine");
    playTone(melody[phase] * 2, now, .24, .009, "triangle");
  }
  if (phase % 2 === 1) playTone(chord[(phase / 2 | 0) % 3] * 2, now, .21, .012, "sine");
  noteIndex++;
}
function setSoundButton(state) {
  soundButton.setAttribute("aria-pressed", String(state === "on"));
  soundButton.setAttribute("aria-label", state === "on" ? "Turn birthday music off" : "Turn birthday music on");
  soundButton.innerHTML = state === "on"
    ? '<svg aria-hidden="true"><use href="#icon-volume" /></svg><span>Music on</span>'
    : `<svg aria-hidden="true"><use href="#icon-mute" /></svg><span>${state === "paused" ? "Music paused" : "Music off"}</span>`;
}
function pauseScore() {
  clearInterval(musicTimer);
  musicTimer = null;
  if (audioContext?.state === "running") audioContext.suspend().catch(() => {});
}
async function startMusic() {
  if (musicPending || musicTimer) return;
  musicPending = true;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    musicWanted = true;
    if (!momentVideo.paused || document.hidden) {
      setSoundButton("paused");
    } else {
      playScoreStep();
      musicTimer = setInterval(playScoreStep, 430);
      setSoundButton("on");
    }
  } catch {
    showToast("Music isn't supported here, but the party is still on!");
  } finally {
    musicPending = false;
  }
}
function playFinaleFanfare() {
  if (!musicWanted || !audioContext || audioContext.state !== "running") return;
  const now = audioContext.currentTime + .08;
  [523.25,659.25,783.99,1046.5].forEach((note, i) => playTone(note, now + i * .17, 1.5, .037, "triangle", .08));
  [261.63,329.63,392].forEach(note => playTone(note, now + .67, 2.7, .015, "sine", .25));
}
soundButton.addEventListener("click", () => {
  if (musicWanted) {
    musicManuallyMuted = true;
    musicWanted = false;
    pauseScore();
    setSoundButton("off");
  } else {
    musicManuallyMuted = false;
    startMusic();
  }
});
document.addEventListener("click", event => {
  if (!musicWanted && !musicManuallyMuted && !event.target.closest("#soundButton, #momentVideo")) startMusic();
}, true);
momentVideo.addEventListener("play", () => {
  if (musicWanted) {
    pauseScore();
    setSoundButton("paused");
  }
});
momentVideo.addEventListener("pause", () => {
  if (musicWanted && !document.hidden) startMusic();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && musicWanted) {
    pauseScore();
    setSoundButton("paused");
  } else if (!document.hidden && musicWanted && momentVideo.paused) {
    startMusic();
  }
});
