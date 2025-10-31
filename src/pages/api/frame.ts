import type { NextApiRequest, NextApiResponse } from "next";
import { Frog } from "frog";
import { handle } from "frog/next";

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000") as `0x${string}`;

const abi = [
  {
    type: "function",
    name: "petRock",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
] as const;

const app = new Frog({
  baseUrl: process.env.NEXT_PUBLIC_URL,
  title: "PetRock",
  imageOptions: { width: 600, height: 400 },
});

app.frame("/", (c) => {
  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  return c.res({
    image: (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          height: "100%",
          width: "100%",
          background: "#111",
          color: "#fff",
        }}
      >
        <img src={`${baseUrl}/stone.png`} width={256} height={256} />
        <div style={{ fontSize: 40 }}>Погладить камень?</div>
      </div>
    ),
    intents: [
      <button action="tx" target="/tx">Погладить</button>,
    ],
  });
});

app.transaction("/tx", (c) => {
  return c.contract({
    abi,
    chainId: "eip155:84532",
    functionName: "petRock",
    to: CONTRACT_ADDRESS,
  });
});

// Pages router export
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return handle(app)(req, res);
}