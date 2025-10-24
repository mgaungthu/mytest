import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const artist = searchParams.get("artist") || "coldplay";

  try {
    const res = await fetch(
      `https://theaudiodb.com/api/v1/json/2/track-top10.php?s=${artist}`
    );

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}