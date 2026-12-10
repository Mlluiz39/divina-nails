const form = document.getElementById("reserva");
const fields = form.elements;
const selected = new URLSearchParams(location.search).get("servico");
// O HTML já traz as opções (para Google e IAs sem JavaScript); limpa antes de reconstruir.
fields.servico.replaceChildren();
for (const service of services) {
  fields.servico.add(new Option(service.name, service.name, false, service.name === selected));
}
function updateSummary() {
  document.getElementById("resumo").value = priceLabel(services[fields.servico.selectedIndex]);
}
function validateTime() {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  const now = Object.fromEntries(parts.map(part => [part.type, part.value]));
  fields.data.min = [now.year, now.month, now.day].join("-");
  const past = fields.data.value === fields.data.min && fields.hora.value &&
    fields.hora.value <= now.hour + ":" + now.minute;
  fields.hora.setCustomValidity(past ? "Escolha um horário futuro." : "");
}
fields.servico.addEventListener("change", updateSummary);
form.addEventListener("input", validateTime);
updateSummary();
validateTime();
form.addEventListener("submit", event => {
  event.preventDefault();
  validateTime();
  if (!form.reportValidity()) return;
  const date = fields.data.value.split("-").reverse().join("/");
  const message = `Olá, Lucianna! Sou ${fields.nome.value.trim()}. Gostaria de agendar ${fields.servico.value} em ${date}, às ${fields.hora.value}. Você tem disponibilidade?`;
  location.href = "https://wa.me/5511981109810?text=" + encodeURIComponent(message);
});
