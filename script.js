const knowledge = [
  {icon:"▦", title:"Расписание занятий", text:"Расписание обычно размещается на информационном стенде или на официальных ресурсах колледжа. Уточните актуальное расписание у куратора или в учебной части.", keys:["расписание","пары","занятия","уроки"]},
  {icon:"▤", title:"Справки и документы", text:"По вопросам получения справок и оформления документов обратитесь в учебную часть или в администрацию колледжа. Уточните список необходимых документов у ответственного сотрудника.", keys:["справка","документ","заявление","оформить"]},
  {icon:"⌘", title:"Специальности", text:"Информацию о специальностях, учебных планах и правилах поступления можно получить в приёмной комиссии колледжа.", keys:["специальност","поступ","професси","обучен"]},
  {icon:"♧", title:"Контакты администрации", text:"Контакты администрации и часы приёма следует уточнить на официальном сайте или информационном стенде колледжа.", keys:["контакт","администрац","директор","телефон"]},
  {icon:"▣", title:"Библиотека", text:"По вопросам графика работы библиотеки, выдачи и возврата учебников обратитесь к сотруднику библиотеки колледжа.", keys:["библиотек","книга","учебник"]},
  {icon:"◎", title:"Производственная практика", text:"Информацию о сроках практики, документах и местах прохождения уточняйте у руководителя практики или в соответствующем отделении.", keys:["практик","дневник","отчёт","отчет"]}
];

const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const input = document.getElementById("question");
const form = document.getElementById("chatForm");

function addMessage(text, type) {
  welcome.classList.add("hidden");
  const el = document.createElement("div");
  el.className = `message ${type}`;
  el.textContent = text;
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
  return el;
}
function answerQuestion(q) {
  const normalized = q.toLowerCase();
  const found = knowledge.find(item => item.keys.some(key => normalized.includes(key)));
  if (found) return found.text;
  if (/(привет|здравств|добрый день)/i.test(q)) return "Здравствуйте! Я помощник колледжа. Могу подсказать информацию о расписании, документах, специальностях, библиотеке и практике.";
  if (/(спасибо|благодарю)/i.test(q)) return "Пожалуйста! Если появятся другие вопросы о колледже, напишите мне.";
  return "Пока я не нашёл точный ответ в демонстрационной базе знаний. Попробуйте задать вопрос о расписании, документах, специальностях, библиотеке или практике. Для точного ответа добавьте проверенную информацию вашего колледжа в базу знаний.";
}
function sendQuestion(q) {
  q = q.trim();
  if (!q) return;
  addMessage(q, "user");
  input.value = "";
  const reply = answerQuestion(q);
  setTimeout(() => addMessage(reply, "bot"), 250);
  const history = JSON.parse(localStorage.getItem("collegeChatHistory") || "[]");
  history.push({question:q, answer:reply, date:new Date().toISOString()});
  localStorage.setItem("collegeChatHistory", JSON.stringify(history.slice(-100)));
}
form.addEventListener("submit", e => { e.preventDefault(); sendQuestion(input.value); });
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => sendQuestion(btn.dataset.question)));
document.getElementById("newChat").addEventListener("click", () => { messages.innerHTML=""; welcome.classList.remove("hidden"); input.focus(); });
document.querySelectorAll(".nav").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".nav").forEach(n => n.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById(btn.dataset.view + "View").classList.remove("hidden");
}));
document.getElementById("knowledgeGrid").innerHTML = knowledge.map(item =>
  `<article class="knowledge-card"><div class="symbol">${item.icon}</div><h3>${item.title}</h3><p>${item.text}</p></article>`
).join("");
