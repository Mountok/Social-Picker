const sites = [
  { name: "YouTube", url: "https://youtube.com" },
  { name: "Instagram", url: "https://instagram.com" },
  { name: "VK", url: "https://vk.com/feed" },
  { name: "Telegram", url: "https://web.telegram.org" },
  { name: "X", url: "https://x.com/home" },
  { name: "TikTok", url: "https://tiktok.com" },
  { name: "Reddit", url: "https://reddit.com" },
  { name: "Discord", url: "https://discord.com/app" },
  { name: "Facebook", url: "https://facebook.com" }
];

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');

let index = 0;
let interval = null;

startBtn.onclick = () => {
  if (interval) return;

  startBtn.disabled = true;
  stopBtn.disabled = false;

  interval = setInterval(() => {
    index = (index + 1) % sites.length;
    display.textContent = sites[index].name;
  }, 100);
};

stopBtn.onclick = () => {
  if (!interval) return;

  clearInterval(interval);
  interval = null;

  stopBtn.disabled = true;
  startBtn.disabled = false;

  const selected = sites[index];

  // короткая пауза — ломаем импульс
  setTimeout(() => {
    chrome.tabs.create({ url: selected.url });
  }, 700);
};