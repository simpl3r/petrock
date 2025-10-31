import { Geist, Geist_Mono } from "next/font/google";
import PetRockFrame from "@/components/PetRockFrame";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`${geistSans.className} ${geistMono.className} min-h-screen bg-zinc-50 dark:bg-black`}>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold mb-2">PetRock — Farcaster мини‑приложение</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          Гладь камень каждые 12 часов в сети Base (Sepolia). Подключи кошелёк и жми кнопку.
        </p>
        <PetRockFrame />
        <div className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
          Фрейм доступен по адресу: <code className="px-1 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded">/api/frame</code>
        </div>
      </main>
    </div>
  );
}
