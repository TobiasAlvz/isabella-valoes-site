// Trechos editoriais do perfil público, conferidos manualmente em 16/12/2026.
// Links individuais gerados pela opção Compartilhar do Google Maps.
// Não gravar respostas da Places API neste arquivo.
import type { GoogleReview } from "./google";

export const reviewPage = "https://www.google.com/maps/place/ISABELLA+VAL%C3%95ES+ADVOCACIA/@-8.0057953,-38.3070778,17z/data=!4m8!3m7!1s0x7a71783c3357d65:0x88af6f13522c96e8!8m2!3d-8.0057953!4d-38.3070778!9m1!1b1!16s%2Fg%2F11x7tr379k";
export const publicRecord = {
  date: "16/12/2026",
  rating: 5,
  total: 291,
  reviews: [
    { author: "Emerson G.", text: "Eu só tenho agradecer a doutora Isabela e toda sua equipe", sourceUrl: "https://maps.app.goo.gl/Eu8dhJenLSDuy3Bv7" },
    { author: "Selma P.", text: "Meu atendimento foi excelente", sourceUrl: "https://maps.app.goo.gl/SfVyPHYw5G3dPuyJ9" },
    { author: "Aparecida S.", text: "esse pessoal que é nota mil, estão de parabéns", sourceUrl: "https://maps.app.goo.gl/kv1DUwugYnFxtx3h9" },
  ].map((item): GoogleReview => ({ ...item, id: item.sourceUrl, stars: 5, time: "", translated: false })),
};
