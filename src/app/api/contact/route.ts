import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  // TODO: kirim email / simpan ke database (Resend, Nodemailer, dll.)
  console.log("Contact message:", parsed.data);

  return NextResponse.json({ ok: true });
}
