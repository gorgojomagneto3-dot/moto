"use client";

import { useState } from "react";
import { Bot, DollarSign, Send } from "lucide-react";
import { negotiatePrice } from "@/actions/negotiatePrice";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function SmartNegotiation() {
  const [offer, setOffer] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Habla bateria, cuanto ofreces por la carrera?" },
  ]);

  const handleNegotiate = async () => {
    if (!offer) return;
    const price = Number.parseFloat(offer);
    if (!Number.isFinite(price) || price <= 0) return;

    const userMsg: Message = { role: "user", text: `S/ ${offer}` };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setOffer("");

    try {
      const result = await negotiatePrice({
        offeredPrice: price,
        distanceKm: 5.2,
        durationMin: 18,
        originLabel: "Plaza Norte",
        destLabel: "Aeropuerto",
      });

      setMessages((prev) => [...prev, { role: "ai", text: result.verdict }]);

      if (result.aiSuggestedPrice) {
        console.log("Precio sugerido por IA:", result.aiSuggestedPrice);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Pucha, se me fue la senal. Repite porfa." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[400px] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 bg-neutral-900 p-3 text-white">
        <Bot className="h-5 w-5 text-green-400" />
        <span className="text-sm font-semibold">Don Lucho (IA)</span>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-neutral-50 p-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                msg.role === "user"
                  ? "rounded-br-none bg-neutral-900 text-white"
                  : "rounded-bl-none border border-neutral-200 bg-white text-neutral-800 shadow-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading ? (
          <p className="ml-2 animate-pulse text-xs text-neutral-400">
            Escribiendo...
          </p>
        ) : null}
      </div>

      <div className="flex gap-2 border-t border-neutral-200 bg-white p-3">
        <div className="relative flex-1">
          <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
          <input
            type="number"
            value={offer}
            onChange={(event) => setOffer(event.target.value)}
            placeholder="Oferta (ej: 15)"
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
          />
        </div>
        <button
          type="button"
          onClick={handleNegotiate}
          disabled={loading || !offer}
          className="rounded-xl bg-green-600 p-2 text-white hover:bg-green-700 disabled:opacity-50"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
