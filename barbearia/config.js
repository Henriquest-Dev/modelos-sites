// Tudo o que muda de cliente para cliente está neste ficheiro.
window.LOJA = {
  modelo: true,                       // false quando o cliente aprovar: tira o aviso e o noindex
  nome: ["Barbearia", "do Largo"],    // uma linha por entrada
  frase: "Corte, barba e conversa em Setúbal. Escolha o serviço e marque por WhatsApp.",
  whatsapp: "",                       // ex.: "351912345678"
  telefone: "",
  morada: "Largo do Exemplo 12, Setúbal",
  mapa: "",                           // link do Google Maps
  instagram: "",
  google: null,                       // ex.: { nota: "5,0", total: 506, link: "https://..." }
  cores: { fundo: "#1257A8", agua: "#CFE3F6", tinta: "#0D1D30" },
  moeda: "€",
  // 0 = domingo. Pares [abre, fecha]; vazio = fechado.
  horario: { 0: [], 1: [], 2: [["09:30","19:00"]], 3: [["09:30","19:00"]], 4: [["09:30","19:00"]], 5: [["09:30","20:00"]], 6: [["09:00","17:00"]] },
  fuso: "Europe/Lisbon",
  servicos: [
    { nome: "Corte", nota: "Máquina e tesoura, com lavagem", preco: 13, min: 30 },
    { nome: "Barba", nota: "Navalha e toalha quente", preco: 9, min: 25 },
    { nome: "Corte de criança", nota: "Até aos 10 anos", preco: 10, min: 25 },
    { nome: "Contornos", nota: "Só pescoço e patilhas", preco: 6, min: 15 },
    { nome: "Sobrancelha", nota: "Com navalha", preco: 4, min: 10 }
  ],
  fotos: []                           // ex.: [{ src: "fotos/1.jpg", alt: "Cliente na cadeira" }]
};
