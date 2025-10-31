/** @jsxImportSource hono/jsx */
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

const app = new Frog();

app.frame("/", (c) => {
  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  return c.res({
    image: `${baseUrl}/stone.png`,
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
export default handle(app);