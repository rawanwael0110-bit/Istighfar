const azkar = [
  {
    title: "سيد الاستغفار",
    text: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليَّ، وأبوء بذنبي، فاغفر لي فإنه لا يغفر الذنوب إلا أنت.",
    target: 7
  },
  { title: "استغفار", text: "أستغفر الله", target: 1000, featured: true },
  { title: "استغفار", text: "أستغفر الله العظيم", target: 33 },
  { title: "استغفار", text: "أستغفر الله الذي لا إله إلا هو الحي القيوم وأتوب إليه", target: 33 },
  { title: "دعاء", text: "رب اغفر لي وتب عليَّ إنك أنت التواب الرحيم", target: 33 },
  { title: "دعاء يونس عليه السلام", text: "لا إله إلا أنت سبحانك إني كنت من الظالمين", target: 33 },
  { title: "دعاء", text: "ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين", target: 33 },
  { title: "دعاء", text: "رب إني ظلمت نفسي ظلمًا كثيرًا، ولا يغفر الذنوب إلا أنت، فاغفر لي مغفرة من عندك وارحمني، إنك أنت الغفور الرحيم", target: 33 },
  { title: "دعاء", text: "اللهم إنك عفو تحب العفو فاعفُ عنا", target: 33 },
  { title: "دعاء", text: "رب اغفر لي ولوالدي وللمؤمنين والمؤمنات يوم يقوم الحساب", target: 33 },
  { title: "دعاء", text: "اللهم رب كل شيء بقدرتك على كل شيء، اغفر لي كل شيء ولا تسألني عن أي شيء", target: 33 },
  { title: "دعاء", text: "اللهم اغفر لي ذنبي كله، دقَّه وجلَّه، وأوله وآخره، وعلانيته وسره، ما علمت منه وما لم أعلم", target: 33 },
  { title: "دعاء", text: "اللهم اغفر لي وارحمني واهدني وارزقني واجبرني وعافني واعفُ عني", target: 33 },
  {
    title: "دعاء",
    text: "ربنا لا تؤاخذنا إن نسينا أو أخطأنا، ربنا ولا تحمل علينا إصرًا كما حملته على الذين من قبلنا، ربنا ولا تحملنا ما لا طاقة لنا به، واعفُ عنا واغفر لنا وارحمنا، أنت مولانا فانصرنا على القوم الكافرين",
    target: 7
  },
  {
    title: "استغفار جامع",
    text: "استغفر الله من إحساس أني بلا ذنب، استغفر الله من كل صلاة حضر فيها جسدي وغاب عنها عقلي وخشوعي، استغفر الله من كل غيبة تلفظ بها لساني، ومن كل أذان ناداني ربي ولم ألبِّ، ومن كل نعمة لم أشكره عليها، ومن كل ابتلاء لم أصبر عليه",
    target: 3
  }
];

const STORAGE_KEY = "istighfar-progress-v1";
let progress = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return azkar.map((item, index) => {
      const value = Number(saved[index]) || 0;
      return Math.min(Math.max(value, 0), item.target);
    });
  } catch {
    return azkar.map(() => 0);
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function renderCards() {
  const container = document.getElementById("azkarList");
  container.innerHTML = azkar.map((item, index) => {
    const count = progress[index];
    const percent = (count / item.target) * 100;
    return `
      <article class="zikr-card ${item.featured ? "featured" : ""}">
        <span class="zikr-label">${item.title}</span>
        <p class="zikr-text">${item.text}</p>
        <div class="zikr-controls">
          <div class="counter"><span id="count-${index}">${count}</span> <small>/ ${item.target}</small></div>
          <button class="count-button" type="button" data-index="${index}" ${count >= item.target ? "disabled" : ""}>
            ${count >= item.target ? "اكتمل الورد ✓" : "سبّحي +"}
          </button>
        </div>
        <div class="card-progress"><span id="bar-${index}" style="width:${percent}%"></span></div>
        <div class="done-message" id="done-${index}">${count >= item.target ? "تقبّل الله منكِ 🤍" : `متبقي ${item.target - count}`}</div>
      </article>`;
  }).join("");

  container.querySelectorAll(".count-button").forEach(button => {
    button.addEventListener("click", () => increment(Number(button.dataset.index)));
  });
  updateOverall();
}

function increment(index) {
  if (progress[index] >= azkar[index].target) return;
  progress[index]++;
  saveProgress();

  const count = progress[index];
  const target = azkar[index].target;
  document.getElementById(`count-${index}`).textContent = count;
  document.getElementById(`bar-${index}`).style.width = `${(count / target) * 100}%`;
  document.getElementById(`done-${index}`).textContent =
    count >= target ? "تقبّل الله منكِ 🤍" : `متبقي ${target - count}`;

  const button = document.querySelector(`.count-button[data-index="${index}"]`);
  if (count >= target) {
    button.disabled = true;
    button.textContent = "اكتمل الورد ✓";
  }
  updateOverall();
}

function updateOverall() {
  const total = azkar.reduce((sum, item) => sum + item.target, 0);
  const current = progress.reduce((sum, value) => sum + value, 0);
  const percent = Math.round((current / total) * 100);
  document.getElementById("overallPercent").textContent = `${percent}%`;
  document.getElementById("overallProgress").style.width = `${percent}%`;
  document.getElementById("overallCount").textContent = `${current.toLocaleString("ar-EG")} من ${total.toLocaleString("ar-EG")} تسبيحة`;
}

document.getElementById("resetAll").addEventListener("click", () => {
  const confirmed = confirm("هل أنتِ متأكدة إنك عايزة تصفّري كل العدادات؟");
  if (!confirmed) return;
  progress = azkar.map(() => 0);
  saveProgress();
  renderCards();
});

renderCards();
