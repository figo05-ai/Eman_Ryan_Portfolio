import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "Revalidation is not configured." },
      { status: 503 },
    );
  }

  const authorization = request.headers.get("authorization");
  if (authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    paths?: string[];
  };

  const paths =
    body.paths?.filter((path) => path.startsWith("/")) ??
    ["/", "/work", "/labs", "/certifications", "/about", "/stories"];

  paths.forEach((path) => revalidatePath(path));
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: paths });
}
