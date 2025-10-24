export const runtime = "nodejs";


import { NextRequest, NextResponse } from "next/server";
import ytdl from "ytdl-core";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  if (!url || !ytdl.validateURL(url)) {
    return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
  }
  

  try {
    // Enforce HTTPS URL
    const safeUrl = url.replace(/^http:\/\//, "https://");
    const info = await ytdl.getInfo(safeUrl);

    const stream = ytdl(safeUrl, {
      filter: "audioonly",
      quality: "highestaudio",
      highWaterMark: 1 << 25,
    });

    const headers = new Headers({
      "Content-Type": "audio/mpeg",
      "Content-Disposition": `inline; filename="${info.videoDetails.title}.mp3"`,
    });

    return new NextResponse(stream as any, { headers });
  } catch (err: any) {
    console.error("Error converting video:", err.message || err);
    return NextResponse.json(
      { error: err.message || "Conversion failed" },
      { status: 500 }
    );
  }
}