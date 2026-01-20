"use client";

import { Ban, Bolt, MapPin, Radio } from "lucide-react";

import DriverWallet from "./DriverWallet";

const MIN_BALANCE_TO_WORK = 2;

type DriverDashboardProps = {
  driverName?: string;
  walletBalance: number;
};

export default function DriverDashboard({
  driverName = "Conductor",
  walletBalance,
}: DriverDashboardProps) {
  const isBlocked = walletBalance < MIN_BALANCE_TO_WORK;
  const isNegative = walletBalance < 0;

  return (
    <section className="space-y-4">
      <header className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <p className="text-xs uppercase text-neutral-500">RideZero Driver</p>
        <h1 className="mt-1 text-2xl font-semibold text-neutral-900">
          Hola, {driverName}
        </h1>
        <div className="mt-3 flex items-center gap-2 text-sm text-neutral-600">
          <Bolt className="h-4 w-4 text-yellow-500" />
          <span>Modo Low Data activo</span>
        </div>
      </header>

      <DriverWallet walletBalance={walletBalance} />

      {isBlocked ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <div className="flex items-center gap-2">
            <Ban className="h-4 w-4" />
            <p className="font-semibold">Bloqueo activo por saldo bajo.</p>
          </div>
          <p className="mt-2">
            Recarga para volver a tomar viajes.{" "}
            {isNegative ? "Tu saldo esta en negativo." : ""}
          </p>
        </div>
      ) : null}

      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <p className="text-xs uppercase text-neutral-500">Estado</p>
        <div className="mt-2 flex items-center gap-2 text-sm font-semibold">
          <Radio className="h-4 w-4 text-green-600" />
          <span>{isBlocked ? "Desconectado" : "Disponible"}</span>
        </div>

        <div className="mt-4 space-y-3">
          <button
            type="button"
            disabled={isBlocked}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white transition enabled:hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isBlocked ? "Recarga para activar" : "Buscar nuevas ofertas"}
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
          >
            <MapPin className="h-4 w-4" />
            Mapa apagado (ahorro de datos)
          </button>
        </div>
      </div>
    </section>
  );
}
