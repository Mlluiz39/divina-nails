const services = [
  { name: "Pé e mão", detail: "Manicure e pedicure na mesma visita.", price: 60 },
  { name: "Só mão", detail: "Cuidado e esmaltação das unhas das mãos.", price: 30 },
  { name: "Só pé", detail: "Cuidado e esmaltação das unhas dos pés.", price: 35 },
  { name: "Spa dos pés", detail: "Hidratação e relaxamento para os pés.", price: 85 },
  { name: "Depilação", detail: "Consulte as regiões atendidas e os valores.", price: null }
];
function priceLabel(service) {
  return service.price === null ? "Sob consulta" :
    service.price.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
}
