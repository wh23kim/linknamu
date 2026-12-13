import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts, getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const validIds = new Set(profile.links.map((l) => l.id));

export async function GET() {
  return NextResponse.json(await getClickCounts());
}

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }
  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  const clicks = await getClicksCollection();
  if (!clicks) {
    return NextResponse.json({ error: "MONGODB_URI가 설정되지 않음" }, { status: 503 });
  }
  await clicks.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
  return NextResponse.json({ ok: true });
}
