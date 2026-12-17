import { GOOGLE_PLACE_ID } from "./google";

const mapsBase = "https://www.google.com/maps/search/?api=1";
const serraQuery = encodeURIComponent("Isabella Valões Advocacia, Rua do Caroá, 84, Serra Talhada, PE, Brasil");
const serraPlaceId = GOOGLE_PLACE_ID;

export const contact = {
  attorney: "Isabella Victória Silva Valões",
  registration: "OAB/PE 61.641",
  coverage: "Atendimento online em todo o Brasil",
  inPerson: "Presencial em Serra Talhada e Arcoverde (PE)",
  whatsappUrl: "https://wa.me/5587991388383",
  whatsappLabel: "(87) 9 9138-8383",
  email: "isabellavaloesadv@gmail.com",
  instagram: "@isabellavaloes.adv",
  instagramUrl: "https://www.instagram.com/isabellavaloes.adv/",
  googleProfile: `${mapsBase}&query=${serraQuery}&query_place_id=${serraPlaceId}`,
  units: [
    {
      city: "Serra Talhada", address: "Rua do Caroá, nº 84", district: "Loteamento Rocha", state: "PE",
      mapUrl: `${mapsBase}&query=${serraQuery}&query_place_id=${serraPlaceId}`,
    },
    {
      city: "Arcoverde", address: "Rua Padre José de Anchieta, nº 173", district: "São Cristóvão", state: "PE",
      mapUrl: `${mapsBase}&query=${encodeURIComponent("Rua Padre José de Anchieta, 173, São Cristóvão, Arcoverde, PE, Brasil")}`,
    },
  ],
} as const;
