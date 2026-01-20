"use client";

import { useState } from "react";
import DriverDashboard from "@/components/DriverDashboard";
import LazyMap from "@/components/LazyMap";
import SmartNegotiation from "@/components/SmartNegotiation";

export default function Home() {
  const [walletBalance, setWalletBalance] = useState(1.5);
  const [view, setView] = useState<"dashboard" | "negotiation">("dashboard");

  return (
    <main className="mx-auto min-h-screen max-w-md bg-neutral-50 p-4 pb-20 font-sans">
      <div className="mb-6 flex gap-2 overflow-x-auto py-2 text-xs">
        <button
          type="button"
          onClick={() => setWalletBalance(5)}
          className="rounded-full bg-green-200 px-3 py-1"
        >
          Simular Saldo S/5
        </button>
        <button
          type="button"
          onClick={() => setWalletBalance(1.5)}
          className="rounded-full bg-yellow-200 px-3 py-1"
        >
          Simular Saldo S/1.5
        </button>
        <button
          type="button"
          onClick={() => setWalletBalance(-2)}
          className="rounded-full bg-red-200 px-3 py-1"
        >
          Simular Deuda
        </button>
      </div>

      {view === "dashboard" ? (
        <div className="space-y-6">
          <DriverDashboard driverName="Luis" walletBalance={walletBalance} />

          {walletBalance >= 2 ? (
            <div className="space-y-2">
              <h3 className="font-semibold text-neutral-900">Mapa en vivo</h3>
              <LazyMap />
            </div>
          ) : null}

          {walletBalance >= 2 ? (
            <button
              type="button"
              onClick={() => setView("negotiation")}
              className="w-full rounded-xl bg-neutral-900 py-4 text-lg font-bold text-white shadow-lg hover:bg-neutral-800"
            >
              Nueva oferta detectada
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setView("dashboard")}
            className="mb-2 text-sm text-neutral-500 hover:text-neutral-900"
          >
            &lt;- Volver al Dashboard
          </button>
          <h1 className="text-xl font-bold">Negociando Carrera</h1>
          <SmartNegotiation />
        </div>
      )}
    </main>
  );
}
