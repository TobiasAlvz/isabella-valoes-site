// Identificador público e permanente do perfil oficial de Serra Talhada.
export const GOOGLE_PLACE_ID = "ChIJZX01w4MXpwcR6JYsUhNvr4g";

// Código "Incorporar um mapa" fornecido pelo próprio Google Maps em 16/12/2026.
export const GOOGLE_MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.9334980289022!2d-38.3070778!3d-8.005795299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7a71783c3357d65%3A0x88af6f13522c96e8!2sISABELLA%20VAL%C3%95ES%20ADVOCACIA!5e0!3m2!1spt-BR!2sbr!4v1797472764817!5m2!1spt-BR!2sbr";

export type GoogleReview = {
  id: string;
  author: string;
  authorUrl?: string;
  avatarUrl?: string;
  stars: number;
  text: string;
  time: string;
  sourceUrl: string;
  reportUrl?: string;
  translated: boolean;
};

export type GoogleReviewResult =
  | { status: "disabled" | "unavailable" }
  | {
      status: "ok";
      rating: number;
      total: number;
      reviews: GoogleReview[];
      attributions: { name: string; url?: string }[];
    };
