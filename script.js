// =============================
//  ЖИВОЙ САЙТ — script.js
// =============================

// Сохраняем основные элементы
const body = document.body;
const timeButtons = document.querySelectorAll(".time-btn");
const moodButtons = document.querySelectorAll(".mood-btn");
const surpriseBtn = document.getElementById("surpriseBtn");
const yearSpan = document.getElementById("year");
const modals = document.querySelectorAll(".modal");

// =============================
//  УСТАНОВКА ГОДА В ФУТЕРЕ
// =============================
yearSpan.textContent = new Date().getFullYear();

// =============================
//  ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// =============================

// Получаем время суток в виде строки
function getCurrentTimePeriod() {
  const hours = new Date().getHours();
  if (hours >= 5 && hours < 12) return "morning";
  if (hours >= 12 && hours < 18) return "day";
  if (hours >= 18 && hours < 22) return "evening";
  return "night";
}

// Применяем время суток к body
function setTimePeriod(period, manual = false) {
  body.setAttribute("data-time", period);

  // Обновляем aria-pressed на кнопках
  timeButtons.forEach((btn) => {
    const active = btn.dataset.time === period;
    btn.setAttribute("aria-pressed", active);
  });

  // Меняем изображение героя, если оно есть
  const heroImage = document.querySelector(".scene-image");
  if (heroImage) {
    const newSrc = heroImage.dataset[`src${capitalize(period)}`];
    if (newSrc) heroImage.src = newSrc;
  }

  // Если включён "авто", каждые 5 минут обновляем
  if (period === "auto" && !manual) {
    setTimeout(() => setTimePeriod(getCurrentTimePeriod()), 300000);
  }
}

// Применяем настроение
function setMood(mood) {
  body.setAttribute("data-mood", mood);

  moodButtons.forEach((btn) => {
    const active = btn.dataset.mood === mood;
    btn.setAttribute("aria-pressed", active);
    btn.setAttribute("aria-checked", active);
  });
}

// Вспомогательная функция для заглавной буквы
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// =============================
//  ОБРАБОТЧИКИ КНОПОК
// =============================

// Переключатели времени суток
timeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const time = btn.dataset.time;
    if (time === "auto") {
      setTimePeriod(getCurrentTimePeriod());
    } else {
      setTimePeriod(time, true);
    }
  });
});

// Переключатели настроения
moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    setMood(mood);
  });
});

// Кнопка "Удиви меня" — случайно меняет время и настроение
if (surpriseBtn) {
  surpriseBtn.addEventListener("click", () => {
    const moods = ["calm", "energetic", "mysterious"];
    const times = ["morning", "day", "evening", "night"];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    const randomTime = times[Math.floor(Math.random() * times.length)];
    setMood(randomMood);
    setTimePeriod(randomTime, true);
    surpriseBtn.textContent = "✨ Вау!";
    setTimeout(() => (surpriseBtn.textContent = "Удиви меня"), 1500);
  });
}

// =============================
//  МОДАЛЬНОЕ ОКНО
// =============================
document.querySelectorAll(".open-modal").forEach((btn) => {
  const target = document.querySelector(btn.dataset.modalTarget);
  btn.addEventListener("click", () => openModal(target));
});

document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = btn.closest(".modal");
    closeModal(modal);
  });
});

function openModal(modal) {
  if (!modal) return;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  if (!modal) return;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Закрытие модалки кликом вне области
modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

// =============================
//  АВТОМАТИЧЕСКИЙ ЗАПУСК
// =============================
window.addEventListener("DOMContentLoaded", () => {
  const currentTime = getCurrentTimePeriod();
  const initialMood = body.dataset.mood || "calm";
  setTimePeriod(currentTime);
  setMood(initialMood);
});




//--- Добавленная часть кода всплывающее окно с загадкой---//

window.onload = function () {
  // --- создаём затемнённый фон ---
  const popup = document.createElement("div");
  popup.style.position = "fixed";
  popup.style.inset = "0";
  popup.style.background = "rgba(0,0,0,0.6)";
  popup.style.display = "flex";
  popup.style.alignItems = "center";
  popup.style.justifyContent = "center";
  popup.style.zIndex = "9999";
  popup.style.animation = "fadeIn 0.6s ease forwards";

  // --- создаём само окно ---
  const content = document.createElement("div");
  content.style.background = "white";
  content.style.padding = "25px";
  content.style.borderRadius = "15px";
  content.style.textAlign = "center";
  content.style.width = "300px";
  content.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
  content.style.animation = "slideDown 0.5s ease forwards";

  const title = document.createElement("h2");
  title.textContent = "Вы преподаватель?";
  content.appendChild(title);

  // --- кнопки ---
  const yesBtn = document.createElement("button");
  yesBtn.textContent = "Да";
  const noBtn = document.createElement("button");
  noBtn.textContent = "Нет";

  [yesBtn, noBtn].forEach((btn) => {
    btn.style.margin = "10px";
    btn.style.padding = "8px 15px";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.backgroundColor = "#0078ff";
    btn.style.color = "white";
    btn.style.cursor = "pointer";
    btn.onmouseover = () => (btn.style.backgroundColor = "#005fcc");
    btn.onmouseout = () => (btn.style.backgroundColor = "#0078ff");
  });

  // --- загадка ---
  const riddleText = document.createElement("p");
  riddleText.textContent = "Загадка: Что можно увидеть с закрытыми глазами?";
  const input = document.createElement("input");
  input.placeholder = "Ваш ответ...";
  input.style.padding = "8px";
  input.style.width = "90%";
  input.style.marginTop = "10px";
  input.style.borderRadius = "6px";
  input.style.border = "1px solid #000000ff";
  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Проверить";
  checkBtn.style.marginTop = "10px";
  checkBtn.style.padding = "8px 15px";
  checkBtn.style.border = "none";
  checkBtn.style.borderRadius = "8px";
  checkBtn.style.backgroundColor = "#0078ff";
  checkBtn.style.color = "white";
  checkBtn.style.cursor = "pointer";
  const msg = document.createElement("p");

  const riddleBlock = document.createElement("div");
  riddleBlock.style.display = "none";
  riddleBlock.append(riddleText, input, checkBtn, msg);

  // --- добавляем кнопки и блоки в окно ---
  const btnBlock = document.createElement("div");
  btnBlock.append(yesBtn, noBtn);
  content.append(btnBlock, riddleBlock);
  popup.appendChild(content);
  document.body.appendChild(popup);

  // --- логика ---
  const correctAnswer = "сон";

  yesBtn.onclick = () => popup.remove();

  noBtn.onclick = () => {
    btnBlock.style.display = "none";
    riddleBlock.style.display = "block";
  };

  checkBtn.onclick = () => {
    const answer = input.value.trim().toLowerCase();
    if (answer === correctAnswer) {
      msg.textContent = "Верно! Добро пожаловать!";
      msg.style.color = "green";
      setTimeout(() => popup.remove(), 1000);
    } else {
      msg.textContent = "Неправильно! Попробуйте ещё раз.";
      msg.style.color = "red";
    }
  };


  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeIn { from {opacity: 0;} to {opacity: 1;} }
    @keyframes slideDown { from {transform: translateY(-30px); opacity:0;} to {transform: translateY(0); opacity:1;} }
  `;
  document.head.appendChild(style);
};








// === Прелоадер ===

// Создаём контейнер
const preloader = document.createElement("div");
preloader.style.position = "fixed";
preloader.style.top = "0";
preloader.style.left = "0";
preloader.style.width = "100%";
preloader.style.height = "100%";
preloader.style.background = "#0d1117"; // тёмный фон, как у геймерских сайтов
preloader.style.display = "flex";
preloader.style.alignItems = "center";
preloader.style.justifyContent = "center";
preloader.style.zIndex = "9999";
preloader.style.transition = "opacity 0.6s ease";

// Создаём спиннер
const spinner = document.createElement("div");
spinner.style.width = "60px";
spinner.style.height = "60px";
spinner.style.border = "6px solid #333";
spinner.style.borderTop = "6px solid #00ff88";
spinner.style.borderRadius = "50%";
spinner.style.animation = "spin 1s linear infinite";

// Добавляем спиннер в прелоадер
preloader.appendChild(spinner);
document.body.appendChild(preloader);

// === Анимация вращения (создаётся через JS) ===
const style = document.createElement("style");
style.textContent = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);

// === Когда страница загрузилась ===
window.addEventListener("load", () => {
  preloader.style.opacity = "0";
  setTimeout(() => {
    preloader.remove();
  }, 600); // через 0.6 сек прелоадер исчезает
});







// === Создаём полосу прогресса ===
const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "6px";
progressBar.style.width = "0%";
progressBar.style.background = "linear-gradient(90deg, #00ff88, #0078ff)";
progressBar.style.zIndex = "9999";
progressBar.style.transition = "width 0.1s linear";
document.body.appendChild(progressBar);



// === Отслеживаем прокрутку ===
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY; // сколько прокрутили сверху
  const docHeight = document.documentElement.scrollHeight - window.innerHeight; // общая прокручиваемая высота
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";
});



