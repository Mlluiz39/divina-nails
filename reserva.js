const fields = document.getElementById("reserva").elements;
const services = Object.values(servicesData).flat();
const selected = new URLSearchParams(location.search).get("servico");
for (const item of services) {
  fields.servico.add(new Option(item.name, item.name, false, item.name === selected));
}

function studioTime() {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  const time = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return { date: [time.year, time.month, time.day].join("-"), minutes: Number(time.hour) * 60 + Number(time.minute) };
}

function updateTimes() {
  const item = services[fields.servico.selectedIndex];
  document.getElementById("resumo").textContent = item.price + " · " + item.duration;
  const today = studioTime();
  fields.data.min = today.date;
  const date = fields.data.value;
  const weekday = new Date(date + "T12:00:00").getDay();
  fields.data.setCustomValidity(date && weekday < 2 ? "Escolha uma data de terça a sábado." : "");
  const preferred = fields.hora.value;
  fields.hora.replaceChildren(new Option("Selecione", ""));
  if (!date || date < today.date || weekday < 2) return;
  for (let min = 540; min + parseInt(item.duration, 10) <= 1140; min += 15) {
    if (date === today.date && min <= today.minutes) continue;
    const time = [Math.floor(min / 60), min % 60].map(v => String(v).padStart(2, "0")).join(":");
    fields.hora.add(new Option(time, time, false, preferred === time));
  }
  if (fields.hora.length === 1) fields.data.setCustomValidity("Escolha outra data. O atendimento já encerrou para este serviço.");
}
fields.data.addEventListener("input", updateTimes);
fields.servico.addEventListener("change", updateTimes);
updateTimes();
document.getElementById("reserva").addEventListener("submit", event => {
  event.preventDefault();
  updateTimes();
  if (!event.currentTarget.reportValidity()) return;
  const day = fields.data.value.split("-").reverse().join("/");
  const message = [
    "Olá! Meu nome é " + fields.nome.value.trim() + ".",
    "Gostaria de agendar " + fields.servico.value + " em " + day + " às " + fields.hora.value + ".",
    "Profissional: " + fields.profissional.value + ". Poderiam confirmar a disponibilidade?"
  ];
  location.href = "https://wa.me/5511998423100?text=" + encodeURIComponent(message.join("\n"));
});
