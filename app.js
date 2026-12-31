const courses = [
  { title: "Основы гейм-дизайна", module: "Модуль 4 из 6", progress: 68, color: "purple", code: "GD" },
  { title: "Баланс игровых механик", module: "Модуль 2 из 5", progress: 42, color: "orange", code: "BM" },
  { title: "Работа с игровыми метриками", module: "Модуль 3 из 4", progress: 75, color: "blue", code: "AN" }
];

const articles = [
  { icon: "UX", title: "Проверка пользовательского опыта", category: "Game UX", time: "12 мин" },
  { icon: "HQ", title: "Как подготовить билд к релизу", category: "Процессы", time: "8 мин" },
  { icon: "QA", title: "Чек-лист тестирования механик", category: "QA", time: "15 мин" }
];

function activeCoursesMarkup() {
  return courses.map(course => `
    <div class="course-row">
      <div class="course-thumb ${course.color}">${course.code}</div>
      <div class="course-info">
        <strong>${course.title}</strong>
        <div class="progress-line"><i style="width:${course.progress}%"></i></div>
        <div class="progress-meta"><span>${course.module}</span><span>${course.progress}%</span></div>
      </div>
      <button class="continue-btn" data-course="${course.title}">Продолжить</button>
    </div>
  `).join("");
}

function articleMarkup() {
  return articles.map(article => `
    <article class="article" data-article="${article.title}">
      <div class="article-icon">${article.icon}</div>
      <div><strong>${article.title}</strong><span>${article.category} · ${article.time}</span></div>
    </article>
  `).join("");
}

document.getElementById("active-courses").innerHTML = activeCoursesMarkup();
document.getElementById("article-list").innerHTML = articleMarkup();

const content = document.getElementById("content");
const breadcrumbs = document.getElementById("breadcrumbs");

function dashboardMarkup() {
  return document.querySelector(".welcome")?.outerHTML || "";
}

function showCourses() {
  breadcrumbs.innerHTML = "<span>Главная</span><span> / Обучение</span>";
  content.innerHTML = `
    <div class="page-title">
      <div><p class="eyebrow">Развитие</p><h1>Обучение</h1></div>
      <button class="primary-btn" id="catalog-btn">Каталог курсов</button>
    </div>
    <input class="search-box" placeholder="Поиск курсов..." id="course-search" />
    <div class="courses-grid">
      ${courses.map(course => `
        <article class="course-card">
          <div class="course-cover ${course.color}">${course.code} / Course</div>
          <div class="course-card-body">
            <h3>${course.title}</h3>
            <p>Практический курс с разбором реальных игровых механик и проектной работы.</p>
            <div class="progress-line"><i style="width:${course.progress}%"></i></div>
            <div class="progress-meta"><span>${course.module}</span><span>${course.progress}%</span></div>
            <button class="continue-btn" style="width:100%;margin-top:12px" data-course="${course.title}">Продолжить курс</button>
          </div>
        </article>
      `).join("")}
    </div>`;
}

function showKnowledge() {
  breadcrumbs.innerHTML = "<span>Главная</span><span> / База знаний</span>";
  content.innerHTML = `
    <div class="page-title">
      <div><p class="eyebrow">Wiki</p><h1>База знаний</h1></div>
      <button class="primary-btn" id="create-article">Создать материал</button>
    </div>
    <input class="search-box" placeholder="Поиск по базе знаний..." id="knowledge-search" />
    <div class="knowledge-table">
      ${[
        ["UX","Проверка пользовательского опыта","Game UX","12 мин","31.12"],
        ["HQ","Как подготовить билд к релизу","Процессы","8 мин","30.12"],
        ["QA","Чек-лист тестирования механик","QA","15 мин","28.12"],
        ["AN","Основы анализа метрик","Аналитика","10 мин","26.12"]
      ].map(row => `
        <div class="table-row" data-article="${row[1]}">
          <div class="article-icon">${row[0]}</div>
          <strong>${row[1]}</strong>
          <span class="tag">${row[2]}</span>
          <small>${row[3]} · ${row[4]}</small>
        </div>`).join("")}
    </div>`;
}

function showAttestation() {
  breadcrumbs.innerHTML = "<span>Главная</span><span> / Аттестация</span>";
  content.innerHTML = `
    <div class="page-title">
      <div><p class="eyebrow">До 24 января</p><h1>Аттестация</h1></div>
      <button class="primary-btn" id="start-test">Начать тестирование</button>
    </div>
    <div class="attestation-grid">
      <section class="panel criteria">
        <div class="panel-head"><div><p class="eyebrow">Критерии</p><h2>Готовность к аттестации</h2></div></div>
        ${[
          ["Знание игровых механик","Пройдено 8 из 10 модулей","92","done"],
          ["Проектирование и баланс","Средний балл по тестам","84","done"],
          ["Аналитика продуктов","Остался 1 практический модуль","78","pending"],
          ["Командная работа","Оценка руководителя","90","done"]
        ].map(item => `
          <div class="criterion ${item[3] === "pending" ? "pending" : ""}">
            <div class="criterion-check">${item[3] === "pending" ? "•" : "✓"}</div>
            <div><strong>${item[0]}</strong><small>${item[1]}</small></div>
            <div class="score">${item[2]} балл.</div>
          </div>`).join("")}
      </section>
      <aside class="panel attestation-side">
        <p class="eyebrow">Итоговый рейтинг</p>
        <div class="attestation-score"><strong>86</strong><span>из 100 баллов</span></div>
        <div class="progress-line"><i style="width:86%; background:#56bd95"></i></div>
        <p style="color:#999;font-size:10px;line-height:1.6;margin-top:12px">Для аттестации требуется 80 баллов и завершение обязательных курсов.</p>
      </aside>
    </div>`;
}

function showDashboard() {
  window.location.reload();
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-item[data-view], .text-button[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    const nav = document.querySelector(`.nav-item[data-view="${button.dataset.view}"]`);
    if (nav) nav.classList.add("active");
    document.querySelector(".sidebar").classList.remove("open");
    if (button.dataset.view === "courses") showCourses();
    if (button.dataset.view === "knowledge") showKnowledge();
    if (button.dataset.view === "attestation") showAttestation();
  });
});

document.querySelector(".mobile-menu").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.addEventListener("click", event => {
  const courseButton = event.target.closest("[data-course]");
  const article = event.target.closest("[data-article]");
  const navDashboard = event.target.closest('.nav-item[data-view="dashboard"]');
  if (courseButton) toast(`Открываем курс: ${courseButton.dataset.course}`);
  if (article) toast(`Открываем материал: ${article.dataset.article}`);
  if (navDashboard) showDashboard();
  if (event.target.id === "start-test") toast("Тестирование запущено");
  if (event.target.id === "catalog-btn") toast("Каталог курсов открыт");
  if (event.target.id === "create-article") toast("Создание нового материала");
});
