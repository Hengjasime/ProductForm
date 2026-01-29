import { PostResponse } from "@/lib/post";


const BASE_API = process.env.NEXT_PUBLIC_API_URL;

export async function fetchPost(): Promise<PostResponse[]> {
  const res = await fetch(`${BASE_API}posts`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts: PostResponse[] = await res.json();
  return posts;
}
