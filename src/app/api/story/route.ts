import { makeStory } from "@/lib/story";

export async function POST(req: Request) {
  try {
    const { line } = await req.json();
    if (typeof line !== "string" || !line.trim() || line.length > 200) {
      return Response.json({ error: "Write one short line." }, { status: 400 });
    }
    return Response.json(await makeStory(line));
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Something went wrong." }, { status: 500 });
  }
}
