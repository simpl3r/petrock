import { useAccount } from "wagmi";
import { useReadContract, useWriteContract } from "wagmi";
import { baseSepolia } from "viem/chains";
import { useMemo } from "react";
import Image from "next/image";

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000") as `0x${string}`;

const abi = [
  {
    type: "function",
    name: "petRock",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "getLastPetTime",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "canPet",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    name: "COOLDOWN",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
] as const;

function formatCountdown(secondsRemaining: number) {
  const hours = Math.floor(secondsRemaining / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;
  return `${hours}ч ${minutes}м ${seconds}с`;
}

export default function PetRockFrame() {
  const { address, isConnected } = useAccount();

  const { data: lastPetTime } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "getLastPetTime",
    args: [address ?? "0x0000000000000000000000000000000000000000"],
    query: { enabled: !!address },
  });

  const { data: canPet } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "canPet",
    args: [address ?? "0x0000000000000000000000000000000000000000"],
    query: { enabled: !!address },
  });

  const { data: cooldown } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "COOLDOWN",
  });

  const { writeContract, isPending } = useWriteContract();

  const secondsRemaining = useMemo(() => {
    const nowSec = Math.floor(Date.now() / 1000);
    const last = Number(lastPetTime ?? 0);
    const cd = Number(cooldown ?? 12 * 3600);
    const remaining = last + cd - nowSec;
    return remaining > 0 ? remaining : 0;
  }, [lastPetTime, cooldown]);

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-2xl">🪨</div>
        <h2 className="text-xl font-semibold">PetRock</h2>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Гладь виртуальный камень раз в 12 часов на Base Sepolia.
      </p>

      <div className="flex items-center justify-center mb-6">
        <div className="h-32 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex items-center justify-center">
          <Image
            src="/stone.png"
            alt="PetRock"
            width={128}
            height={128}
            className="object-cover"
            priority
          />
        </div>
      </div>

      {!isConnected && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Подключи кошелёк (Injected) и попробуй погладить камень.
        </p>
      )}

      {isConnected && (
        <div className="space-y-2">
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            Последнее поглаживание: {Number(lastPetTime ?? 0) > 0 ? new Date(Number(lastPetTime) * 1000).toLocaleString() : "—"}
          </div>
          <div className="text-sm">
            {canPet ? (
              <span className="text-green-600">Можно гладить сейчас</span>
            ) : (
              <span className="text-red-600">Ещё нельзя: {formatCountdown(secondsRemaining)}</span>
            )}
          </div>
          <button
            className="mt-2 w-full rounded-lg bg-zinc-900 text-white py-2 disabled:bg-zinc-400"
            disabled={!canPet || isPending}
            onClick={() =>
              writeContract({
                address: CONTRACT_ADDRESS,
                abi,
                functionName: "petRock",
                chainId: baseSepolia.id,
              })
            }
          >
            {isPending ? "Отправка…" : "Погладить камень"}
          </button>
        </div>
      )}
    </div>
  );
}