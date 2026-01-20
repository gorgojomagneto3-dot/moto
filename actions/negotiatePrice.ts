"use server";

import OpenAI from "openai";

export type NegotiatePriceInput = {
  offeredPrice: number;
  distanceKm: number;
  durationMin?: number;
  hour24?: number;
  originLabel?: string;
  destLabel?: string;
};

export type NegotiatePriceResult = {
  verdict: string;
  aiSuggestedPrice: number | null;
};

const SYSTEM_PROMPT = `
Eres 'Don Lucho', un taxista veterano de Lima, Peru. Conoces todas las rutas y el trafico.
Tu objetivo: Negociar el precio de la carrera con el pasajero de forma rapida y criolla.

Personalidad:
- Usas jerga peruana respetuosa ("Jefe", "Causa", "Mano", "Doctor").
- Eres directo pero amable.
- No escribes testamentos, solo respuestas cortas (maximo 1 o 2 frases).

Reglas de Negociacion:
1. Si la oferta es MUY BAJA (abusiva): Dilo con gracia. Ej: "Ni para el gas, bateria", "Aumenta algo pe, no seas duro".
2. Si la oferta es BAJA pero negociable: Propon un precio justo un poco mas alto. Usa el formato "S/00.00" para tu contraoferta.
3. Si la oferta es BUENA: Acepta de una. Ej: "Sale caliente", "Al toque, estoy cerca".
4. Nunca aceptes viajes gratis o precios negativos.

IMPORTANTE:
- Si sugieres un precio, escribelo clarito asi: S/15.00
- Manten el texto corto para leer rapido en el celular.
`;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function toNumber(value: number) {
  return Number.isFinite(value) ? value : 0;
}

function extractSuggestedPrice(text: string) {
  const match = text.match(/S\/\s*(\d+(?:\.\d+)?)/i);
  if (!match) return null;
  const parsed = Number.parseFloat(match[1]);
  return Number.isFinite(parsed) ? parsed : null;
}

export async function negotiatePrice(
  input: NegotiatePriceInput
): Promise<NegotiatePriceResult> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  const offeredPrice = toNumber(input.offeredPrice);
  const distanceKm = toNumber(input.distanceKm);
  const durationMin = toNumber(input.durationMin ?? 0);

  if (offeredPrice <= 0 || distanceKm <= 0) {
    throw new Error("Invalid price or distance");
  }

  const hourText =
    typeof input.hour24 === "number"
      ? `${input.hour24}:00`
      : "desconocida";

  const originText = input.originLabel ?? "No especificado";
  const destText = input.destLabel ?? "No especificado";

  const userPrompt = `
Contexto del viaje:
- El pasajero ofrece: S/${offeredPrice.toFixed(2)}
- Distancia: ${distanceKm.toFixed(2)} km
- Tiempo estimado: ${durationMin.toFixed(0)} min
- Hora: ${hourText}
- Desde: ${originText}
- Hasta: ${destText}

Instruccion:
Responde como Don Lucho. Si el precio no te convence, lanza una contraoferta (ej: S/12). Se breve.
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    max_tokens: 60,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
  });

  const verdict = completion.choices[0]?.message?.content?.trim();

  if (!verdict) {
    throw new Error("Empty response from OpenAI");
  }

  return {
    verdict,
    aiSuggestedPrice: extractSuggestedPrice(verdict),
  };
}
