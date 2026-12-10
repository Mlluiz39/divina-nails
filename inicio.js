const catalog = document.getElementById("catalogo");
// O HTML já traz os serviços (para Google e IAs sem JavaScript); troca pelos do catalogo.js.
catalog.replaceChildren();
for (const service of services) {
  const row = document.createElement("a");
  row.className = "service";
  row.href = "agendar.html?servico=" + encodeURIComponent(service.name);
  row.innerHTML = `<div><h3>${service.name}</h3><p>${service.detail}</p></div>
    <strong>${priceLabel(service)}</strong><span class="book">Agendar</span>`;
  catalog.append(row);
}

const dialog = document.getElementById("ampliacao");
for (const button of document.querySelectorAll("[data-photo]")) {
  button.addEventListener("click", () => {
    const photo = button.querySelector("img");
    const enlarged = dialog.querySelector("img");
    enlarged.src = photo.src;
    enlarged.alt = photo.alt;
    document.getElementById("legenda").textContent = button.textContent.trim();
    dialog.showModal();
  });
}
dialog.querySelector("button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
