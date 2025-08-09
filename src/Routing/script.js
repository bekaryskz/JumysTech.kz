const vacancies = [
  {
    title: "Junior Frontend Developer (React)",
    company: "DevStart.kz",
    location: "Удалённо",
    salary: "200 000 ₸"
  },
  {
    title: "QA Engineer (Junior)",
    company: "Testify",
    location: "Алматы",
    salary: "180 000 ₸"
  },
  {
    title: "Junior Backend Developer (Node.js)",
    company: "CodeWorks",
    location: "Нур-Султан",
    salary: "210 000 ₸"
  }
];

const vacancyList = document.getElementById("vacancy-list");
const vacancySelect = document.getElementById("vacancy-select");
const form = document.getElementById("apply-form");
const successMessage = document.getElementById("success-message");

// Отобразить вакансии
vacancies.forEach((v, index) => {
  const card = document.createElement("div");
  card.className = "vacancy-card";
  card.innerHTML = `
    <h3>${v.title}</h3>
    <p>Компания: ${v.company}</p>
    <p>Локация: ${v.location}</p>
    <p>Зарплата: ${v.salary}</p>
  `;
  vacancyList.appendChild(card);

  // Добавить в select
  const option = document.createElement("option");
  option.value = v.title;
  option.text = v.title;
  vacancySelect.appendChild(option);
});

// Обработка формы отклика
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const vacancy = document.getElementById("vacancy-select").value;

  successMessage.innerHTML = Спасибо, ${name}! Вы откликнулись на вакансию "${vacancy}". Мы свяжемся с вами на ${email}.;
  form.reset();
});