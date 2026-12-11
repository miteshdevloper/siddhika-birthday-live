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
const memoryVideo = $("#memoryVideo");
const memoryVideos = [momentVideo, memoryVideo];
const videoIsPlaying = () => memoryVideos.some(video => !video.paused);

const gallery = $("#photoGallery");
const galleryDialog = $("#galleryDialog");
const galleryImage = $("#galleryFullImage");
// The pictures illustrate the chapters, not the actual age when each was taken.
const ageCards = [
  { photo: 13, title: "The little spark.", message: "One year in, and the world already had a new favourite person.", tag: "100% CUTE" },
  { photo: 12, title: "Tiny but mighty.", message: "Two candles for someone who was always going to shine bright.", tag: "200% CHARM" },
  { photo: 11, title: "Here comes the fun.", message: "Three years of making ordinary days feel a little less ordinary.", tag: "300% SUNSHINE" },
  { photo: 9, title: "The plot thickens.", message: "The best stories have a main character. Ours has you.", tag: "400% MAGIC" },
  { photo: 10, title: "High-five, superstar.", message: "Five feels like the perfect excuse to celebrate that smile.", tag: "500% COZY" },
  { photo: 16, title: "The laugh factor.", message: "You have a gift for turning a little moment into a favourite memory.", tag: "90% FUNNY" },
  { photo: 7, title: "Lucky number seven.", message: "The luckiest part is getting to know you.", tag: "700% LOVED" },
  { photo: 14, title: "A whole vibe.", message: "You have always had your own kind of cool.", tag: "800% ICONIC" },
  { photo: 18, title: "Better together.", message: "Every photo with you in it has a little extra life.", tag: "900% HEART" },
  { photo: 17, title: "Double digits.", message: "Ten little chapters down, so many beautiful ones to go.", tag: "1000% JOY" },
  { photo: 5, title: "Quiet magic.", message: "Even in the smallest moments, you're completely yourself.", tag: "100% YOU" },
  { photo: 3, title: "The big ideas era.", message: "Your bright mind makes every conversation more interesting.", tag: "1200% SMART" },
  { photo: 21, title: "Lucky thirteen.", message: "A whole new chapter and still the same incredible person.", tag: "1300% SPARKLE" },
  { photo: 2, title: "Fourteen & blooming.", message: "Here's to being you, more and more, every single year.", tag: "∞ LOVED" }
];
const photoCount = ageCards.length;
let activePhoto = 0;
const photoPath = index => `assets/photos/photo-${String(ageCards[index].photo).padStart(2, "0")}.jpeg`;
function showPhoto(index) {
  activePhoto = (index + photoCount) % photoCount;
  galleryImage.src = photoPath(activePhoto);
  galleryImage.alt = `Photo in age ${activePhoto + 1} birthday card`;
  $("#galleryAgeLabel").textContent = `AGE ${String(activePhoto + 1).padStart(2, "0")} / ${ageCards[activePhoto].tag}`;
  $("#galleryAgeTitle").textContent = ageCards[activePhoto].title;
  $("#galleryAgeMessage").textContent = ageCards[activePhoto].message;
  $("#galleryCount").textContent = `AGE ${String(activePhoto + 1).padStart(2, "0")} / 14`;
}
for (let index = 0; index < photoCount; index++) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "age-card";
  button.setAttribute("aria-label", `Open age ${index + 1} birthday card: ${ageCards[index].title}`);
  const photo = document.createElement("img");
  photo.src = photoPath(index);
  photo.alt = "";
  photo.loading = "lazy";
  photo.decoding = "async";
  const number = document.createElement("strong");
  number.className = "age-card-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const tag = document.createElement("span");
  tag.className = "age-card-tag";
  tag.textContent = ageCards[index].tag;
  const caption = document.createElement("span");
  caption.className = "age-card-caption";
  caption.textContent = ageCards[index].title;
  button.append(photo, number, tag, caption);
  button.addEventListener("click", () => {
    showPhoto(index);
    galleryDialog.showModal();
    if (!reducedMotion.matches && window.gsap) {
      gsap.fromTo(".gallery-dialog-inner",
        { y: 22, scale: .95, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: .42, ease: "back.out(1.4)", clearProps: "all" });
    }
  });
  gallery.append(button);
}
$("#closeGallery").addEventListener("click", () => galleryDialog.close());
$("#galleryPrevious").addEventListener("click", () => showPhoto(activePhoto - 1));
$("#galleryNext").addEventListener("click", () => showPhoto(activePhoto + 1));
galleryDialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") { event.preventDefault(); showPhoto(activePhoto - 1); }
  if (event.key === "ArrowRight") { event.preventDefault(); showPhoto(activePhoto + 1); }
});
galleryDialog.addEventListener("close", () => { galleryImage.removeAttribute("src"); });
const birthdayMusic = $("#birthdayMusic");
const musicGate = $("#musicGate");
birthdayMusic.volume = 0.45;
let musicWanted = false;
let musicPending = false;
let musicManuallyMuted = false;
function setSoundButton(state) {
  soundButton.setAttribute("aria-pressed", String(state === "on"));
  soundButton.setAttribute("aria-label", state === "on" ? "Turn birthday music off" : "Turn birthday music on");
  soundButton.innerHTML = state === "on"
    ? '<svg aria-hidden="true"><use href="#icon-volume" /></svg><span>Music on</span>'
    : `<svg aria-hidden="true"><use href="#icon-mute" /></svg><span>${state === "paused" ? "Music paused" : "Music off"}</span>`;
}
function pauseScore() {
  birthdayMusic.pause();
}
async function startMusic() {
  if (musicPending) return;
  musicPending = true;
  try {
    if (videoIsPlaying() || document.hidden) {
      musicWanted = true;
      setSoundButton("paused");
    } else {
      await birthdayMusic.play();
      musicWanted = true;
      setSoundButton("on");
    }
  } catch {
    if (!musicGate.hidden) $("#introSoundNote").textContent = "Tap Start with music to begin the birthday.";
  } finally {
    musicPending = false;
  }
}
let opening = false;
function revealBirthday() {
  const finish = () => {
    musicGate.hidden = true;
    opening = false;
    $(".hero .button").focus({ preventScroll: true });
  };
  if (reducedMotion.matches || !window.gsap) { finish(); return; }
  gsap.timeline({ onComplete: finish })
    .to(".intro-marquee", { autoAlpha: 0, duration: 0.25 }, 0)
    .to(".intro-eyebrow, .intro-subtitle, .intro-start, .intro-sound-note", { autoAlpha: 0, y: 18, duration: 0.3, stagger: 0.035 }, 0)
    .to(".intro-title", { scale: 0.22, duration: 0.75, ease: "power3.inOut" }, 0.12)
    .to(".intro-title", { autoAlpha: 0, duration: 0.3 }, 0.76)
    .to(".intro-panel-left", { xPercent: -101, duration: 1, ease: "power4.inOut" }, 0.73)
    .to(".intro-panel-right", { xPercent: 101, duration: 1, ease: "power4.inOut" }, 0.73);
}
$("#beginBirthday").addEventListener("click", async () => {
  if (opening) return;
  opening = true;
  try {
    await birthdayMusic.play();
    musicWanted = true;
    musicManuallyMuted = false;
    setSoundButton("on");
    revealBirthday();
  } catch {
    opening = false;
    $("#introSoundNote").textContent = "Couldn't start the song. Tap again to try.";
  }
});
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
  if (!musicWanted && !musicManuallyMuted && !event.target.closest("#soundButton, #musicGate, video")) startMusic();
}, true);
memoryVideos.forEach(video => {
  video.addEventListener("play", () => {
    memoryVideos.filter(other => other !== video).forEach(other => other.pause());
    if (musicWanted) {
      pauseScore();
      setSoundButton("paused");
    }
  });
  video.addEventListener("pause", () => {
    if (musicWanted && !document.hidden && !videoIsPlaying()) startMusic();
  });
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && musicWanted) {
    pauseScore();
    setSoundButton("paused");
  } else if (!document.hidden && musicWanted && !videoIsPlaying()) {
    startMusic();
  }
});
// Try immediately; if the browser blocks audible autoplay, a single start tap unlocks it.
startMusic();
