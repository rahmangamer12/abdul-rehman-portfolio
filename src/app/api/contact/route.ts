import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { profile } from "@/lib/data";

const clean = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Bots fill the hidden field; pretend it worked.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const topic = clean(body.topic, 80);
  const region = clean(body.region, 40);
  const message = String(body.message ?? "").trim().slice(0, 3000);

  if (!name || !message || phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ ok: false, error: "Please add your name, a WhatsApp number and a message." }, { status: 400 });
  }

  let saved = false;
  let id: number | null = null;
  if (process.env.DATABASE_URL) {
    try {
      const sql = neon(process.env.DATABASE_URL);
      const rows = await sql`insert into portfolio_leads (name, phone, topic, region, message)
        values (${name}, ${phone}, ${topic}, ${region}, ${message}) returning id`;
      id = Number(rows[0]?.id);
      saved = true;
    } catch (e) {
      console.error("lead save failed", e);
    }
  }

  // Automatic WhatsApp to the owner through CallMeBot (free), when the key is set.
  let notified = false;
  const key = process.env.CALLMEBOT_KEY;
  if (key) {
    const text = `New lead from your portfolio${id ? ` #${id}` : ""}\nName: ${name}\nWhatsApp: ${phone}\nNeeds: ${topic}\nRegion: ${region}\n\n${message}`;
    const url = `https://api.callmebot.com/whatsapp.php?phone=${profile.whatsapp}&text=${encodeURIComponent(text.slice(0, 1500))}&apikey=${encodeURIComponent(key)}`;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
      notified = r.ok;
      if (notified && saved && id) {
        const sql = neon(process.env.DATABASE_URL!);
        await sql`update portfolio_leads set notified = true where id = ${id}`;
      }
    } catch (e) {
      console.error("whatsapp notify failed", e);
    }
  }

  return NextResponse.json({ ok: true, saved, notified });
}
