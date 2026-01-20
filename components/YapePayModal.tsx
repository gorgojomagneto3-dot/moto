"use client";

import { Copy, MessageCircle, X } from "lucide-react";
import { useMemo, useState } from "react";

type YapePayModalProps = {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber?: string;
};

export default function YapePayModal({
  isOpen,
  onClose,
  phoneNumber = "944507095",
}: YapePayModalProps) {
  const [copied, setCopied] = useState(false);

  const whatsappLink = useMemo(() => {
    const text =
      "Hola RideZero, hice una recarga por Yape. Adjunto captura para validar mi saldo.";
    return `https://wa.me/51${phoneNumber}?text=${encodeURIComponent(text)}`;
  }, [phoneNumber]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900">
            Boveda Yape
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <p className="text-sm text-neutral-600">
            Recarga al numero para activar tu saldo.
          </p>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
            <span className="text-xs uppercase text-neutral-500">
              Numero Yape
            </span>
            <div className="mt-1 text-2xl font-semibold tracking-wide text-neutral-900">
              {phoneNumber}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copiado" : "Copiar numero"}
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4" />
            Confirmar por WhatsApp
          </a>

          <p className="text-xs text-neutral-500">
            La recarga se valida manualmente en minutos.
          </p>
        </div>
      </div>
    </div>
  );
}
