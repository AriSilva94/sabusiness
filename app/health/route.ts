import { connection } from "next/server";

export async function GET(): Promise<Response> {
  await connection();
  return Response.json(
    { status: "ok", revision: process.env.APP_REVISION ?? "local" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
