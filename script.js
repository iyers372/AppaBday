const body = document.body;

const introLayer = document.getElementById("introLayer");
const typedTextEl = document.getElementById("typedText");

const topHeader = document.getElementById("topHeader");
const giftGrid = document.getElementById("giftGrid");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

const PRESENTS = document.querySelectorAll(".present");

const introText = "Happy Birthday Appa, Love you the most";
let typeIndex = 0;
let deleting = false;

function typeLoop(){
  typedTextEl.textContent = introText.slice(0, typeIndex);

  if (!deleting) {
    if (typeIndex < introText.length) {
      typeIndex++;
      setTimeout(typeLoop, 80);
    } else {
      setTimeout(() => {
        deleting = true;
        setTimeout(typeLoop, 45);
      }, 700);
    }
  } else {
    if (typeIndex > 0) {
      typeIndex--;
      setTimeout(typeLoop, 35);
    } else {
      revealGifts();
    }
  }
}

function revealGifts(){
  introLayer.style.opacity = "0";
  introLayer.style.transition = "opacity 350ms ease";

  setTimeout(() => {
    introLayer.style.display = "none";
    body.classList.add("revealed");

    topHeader.classList.remove("hidden");
    giftGrid.classList.remove("hidden");
    topHeader.classList.add("fade-in");
    giftGrid.classList.add("fade-in");
  }, 360);
}

typeLoop();

PRESENTS.forEach(btn => {
  btn.addEventListener("click", () => {
    openBox(btn.dataset.box);
    confettiBurst(110);
  });
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

function closeModal(){
  modal.classList.add("hidden");
  modalBody.innerHTML = "";
}

const DATA = {
  reasons: {
    title: "Highlight Memories",
    items: [
      { title: "Cycling in Bekal", text: "When just you and me went cycling through the village in Bekal, you kept telling me to be careful but ended up falling in the bush yourself and we laughed so much after. But the end result at the top of the hill was worth it." },
      { title: "Meeting Ruhaan for the first time", text: "When you met my now ex-boyfriend for the first time and told him 'NOT TO DO ALL THIS, FOCUS ON SCHOOL, STUDY HARD' LOL" },
      { title: "Our walks", text: "Walking from home, to CCI/ Temple, walking there, then me forcing us to walk back and not take metro :P; all while I gossip nonstop" },
      { title: "You waiting for me at the airport", text: "When I come out of Gate B and see your head towering over everyone else and the smile on yours and mom's face when you see me, that's when I feel 'Yeah, I'm home'. " },
      { title: "Jhaddoo + Pushup", text: "I remember when I was still a kid, you used to hang me upside down and do jhaddoo with my hair and I used to LAUGH so much. Also remember when you used to do namaskar, I would sit on your back and you would carry me on your way up. " }
    ]
  },

  memories: {
    title: "Appa's Life Lessons",
    items: [
      { title: "Be good, Do good", text: "Your constant reminder to stay on the straight and narrow. Help others and allow others to help you. Short, sweet, precise. 10/10 for this one" },
      { title: "Just do your best, whatever happens after, we'll be happy", text: "I love that you actually mean this one. I remember once in HillSpring, I had studied my BFA off for a math test, genuinely tried really hard but still got a solid 7/30. You still hugged me, told me 'It's okay Kannamma, I know you tried your best'." },
      { title: "Amma and Appa are always here", text: "Your line of 'Whatever happens, you should be able to tell either Amma or Appa about it'; is so true but I think it backfired on you only cause now I give you TMI haha. But your support is what got me where I am. I know whatever happens, Appa always has my back." }
    ]
  },

  jokes: {
    title: "Things I 100% got from you",
    items: [
      { title: "The Food. Always the Food.", text: "My short fuse when I get hungry is 100000% a you thing. Solidified in Vegas with 'WHAT ARE THE OPTIONS????' Neither you, nor I can stand hunger." },
      { title: "Not the height", text: "Pretty self explanatory. Got a lot of other genes like your temper, work ethic, but not the height." }
    ]
  },

  openwhen: {
    title: "Just Appa Things",
    items: [
      { title: "Always walking up and down when on the phone", text: "I have noticed that 9/10 times, when you're on a call with me or anyone, you're usually walking up and down. Gotta get those steps in though." },
      { title: "Giggling when I plop on the sofa and say WHATCHA DOIN", text: "No matter how many times I do it, you giggle a little everytime without fail :P it's damn cute." },
      { title: "Afternoon Nap + Bedtime at 11pm", text: "It could be New Year's, it could be your birthday, my birthday or anything; but Appa has a hard stop at 11pm. And ofc, post lunch nap is non-negotiable." },
      { title: "Kutti Pappu + 3 taps", text: "Everytime I come to hug you; you always say 'Kutti Pappu' and give me exactly 3 taps on my back :P" },
      { title: "Heart after call", text: "After we have our calls, you always send me a heart emoji, without fail, even if you're running to the bathroom immediately after the call; you always send me the heart emoji." }
    ]
  },

  // ✅ NEW SECTION (6 placeholder cards)
  quotes: {
    title: "Iconic Appa Quotes",
    items: [
      { title: "'What did Boss say?", text: "No matter what the question is, Boss's instructions are what we follow." },
      { title: "Arey ya Sush messed up my brio settings again", text: "I move the seat half an inch back since I CANT sit as close as you, and immediately this quote appears." },
      { title: "Send Bank Statement", text: "Always shows up with such urgency, and you always want them IMMEDIATELY, so I send them in full panic till I get an email 2 weeks later saying 'thanks for statements, what's this charge?' MEANING: you didn't look at it for 2 weeks" },
      { title: "DAAANKEY, HAAALLOO, BFA/BFT", text: "All of these are things ONLY you say; none of us can replicate it as much as we try" },
      { title: "no.", text: "You hear the 'PAAAA' coming from me and your immediate reflex is is no. Don't even hear the question" },
      { title: "VIDYA SHE'S BULLYING ME YA", text: "Running to boss to complain about me cause I'm ragging you and mom rolling her eyes in the corner LOL" }
    ]
  }
};

let activeKey = null;
let activeIndex = 0;

function openBox(key){
  activeKey = key;
  activeIndex = 0;
  modal.classList.remove("hidden");
  renderCarousel();
}

function renderCarousel(){
  const pack = DATA[activeKey];
  const items = pack.items;
  const total = items.length;
  const current = items[activeIndex];

  const progressPercent = Math.round(((activeIndex + 1) / total) * 100);

  modalBody.innerHTML = `
    <div class="vault-header">
      <h2 class="vault-title">${escapeHTML(pack.title)}</h2>
      <div class="vault-progress" aria-label="Progress">
        <div style="width:${progressPercent}%;"></div>
      </div>
    </div>

    <div class="memory-card">
      <h3>${escapeHTML(current.title)}</h3>
      <p>${escapeHTML(current.text)}</p>
    </div>

    <div class="vault-nav">
      <button class="arrow" id="prevItem" type="button" aria-label="Previous">←</button>
      <button class="arrow" id="nextItem" type="button" aria-label="Next">→</button>
    </div>

    <p style="text-align:center; margin:8px 0 0; color:rgba(255,255,255,0.75); font-size:13px;">
      ${activeIndex + 1} / ${total}
    </p>
  `;

  const prev = document.getElementById("prevItem");
  const next = document.getElementById("nextItem");

  prev.disabled = activeIndex === 0;
  next.disabled = activeIndex === total - 1;

  prev.style.opacity = prev.disabled ? "0.45" : "1";
  next.style.opacity = next.disabled ? "0.45" : "1";

  prev.addEventListener("click", () => {
    if (activeIndex > 0) {
      activeIndex--;
      renderCarousel();
    }
  });

  next.addEventListener("click", () => {
    if (activeIndex < total - 1) {
      activeIndex++;
      renderCarousel();
    }
  });
}

function confettiBurst(count = 110){
const colors = [
  "rgba(30, 58, 138, 0.95)",
  "rgba(15, 23, 42, 0.95)",
  "rgba(255,255,255,0.95)",
  "rgba(59, 130, 246, 0.90)"
];

  for(let i=0;i<count;i++){
    const piece = document.createElement("div");
    const size = rand(5, 11);
    const left = rand(0, 100);
    const drift = rand(-55, 55);
    const duration = rand(1200, 2400);
    const delay = rand(0, 160);

    piece.style.position = "fixed";
    piece.style.zIndex = "1000";
    piece.style.left = left + "vw";
    piece.style.top = "-14px";
    piece.style.width = size + "px";
    piece.style.height = size + "px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    piece.style.opacity = "0.98";
    piece.style.transform = `translateX(0px) rotate(${rand(0, 360)}deg)`;
    piece.style.transition = `transform ${duration}ms linear, opacity ${duration}ms linear`;

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.style.transform = `translate(${drift}px, 115vh) rotate(${rand(240, 720)}deg)`;
      piece.style.opacity = "0";
    }, delay);

    setTimeout(() => piece.remove(), duration + delay + 60);
  }
}

function rand(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function escapeHTML(str){
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}