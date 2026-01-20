"use client";

import { AlertTriangle, Wallet } from "lucide-react";
import { useState } from "react";

import YapePayModal from "./YapePayModal";

const LOW_BALANCE_THRESHOLD = 3;

type DriverWalletProps = {
  walletBalance: number;
};

export default function DriverWallet({ walletBalance }: DriverWalletProps) {
  const [showYape, setShowYape] = useState(false);
  const lowBalance = walletBalance < LOW_BALANCE_THRESHOLD;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-neutral-500">Saldo virtual</p>
          <p className="mt-1 text-3xl font-bold text-neutral-900">
            S/{walletBalance.toFixed(2)}
          </p>
        </div>
        <div className="rounded-full bg-neutral-100 p-3 text-neutral-700">
          <Wallet className="h-5 w-5" />
        </div>
      </div>

      {lowBalance ? (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertTriangle className="mt-0.5 h-4 w-4" />
          <span>
            Oe! Te vas a quedar sin saldo. Recarga al toque.
          </span>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setShowYape(true)}
        className="mt-4 w-full rounded-xl bg-neutral-900 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
      >
        Recargar con Yape
      </button>

      <YapePayModal isOpen={showYape} onClose={() => setShowYape(false)} />
    </div>
  );
}
