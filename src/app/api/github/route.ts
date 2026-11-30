import { NextResponse } from "next/server";
import { CURATED_PROJECTS } from "@/data/projectsData";

export async function GET() {
  return NextResponse.json(CURATED_PROJECTS);
}
