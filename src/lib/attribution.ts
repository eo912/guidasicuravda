/**
 * Origine della visita, da allegare alla richiesta inviata dal modulo.
 *
 * DISATTIVATA: l'informativa pubblicata elenca in modo esclusivo i dati del
 * modulo e non cita l'origine. Impostare a true solo dopo l'approvazione e la
 * pubblicazione della nuova Privacy Policy (mandato GSV-TRACK-02).
 *
 * Nessun cookie e nessun localStorage: i valori restano in memoria fino alla
 * chiusura o al ricaricamento della pagina.
 */
export const ORIGIN_IN_FORM_ENABLED: boolean = false;

export interface Origin {
  origine_source?: string;
  origine_medium?: string;
  origine_campaign?: string;
  origine_sito?: string;
  pagina_ingresso?: string;
}

/** Accetta solo etichette brevi; scarta email e testo libero. */
function cleanLabel(value: string | null): string | undefined {
  const label = value?.trim().toLowerCase();
  return label && /^[a-z0-9._-]{1,60}$/.test(label) ? label : undefined;
}

export function readOrigin(url: string, referrer: string): Origin {
  const page = new URL(url);
  const origin: Origin = {
    origine_source: cleanLabel(page.searchParams.get("utm_source")),
    origine_medium: cleanLabel(page.searchParams.get("utm_medium")),
    origine_campaign: cleanLabel(page.searchParams.get("utm_campaign")),
    pagina_ingresso: page.pathname.slice(0, 100),
  };
  try {
    // Solo il dominio di provenienza, mai l'indirizzo completo.
    const host = new URL(referrer).hostname;
    if (host && host !== page.hostname) origin.origine_sito = host;
  } catch {
    // nessuna provenienza disponibile
  }
  return origin;
}

const landing: Origin =
  ORIGIN_IN_FORM_ENABLED && typeof window !== "undefined"
    ? readOrigin(window.location.href, document.referrer)
    : {};

export function getOriginFields(): Origin {
  return landing;
}
