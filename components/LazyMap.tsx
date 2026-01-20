"use client";

import dynamic from "next/dynamic";
import { Loader } from "lucide-react";

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 w-full items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400">
      <Loader className="h-6 w-6 animate-spin" />
    </div>
  ),
});

export default function LazyMap() {
  return (
    <div className="h-64 w-full">
      <MapComponent />
    </div>
  );
}
