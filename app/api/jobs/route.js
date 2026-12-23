import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ batch: 2027, jobs: [{ company: "EY", role: "Full Stack Developer Intern", location: "Chennai" }] });
}
