import PostCard from "@/components/PostCard";
import { PostResponse } from "@/lib/post";

async function fetchPostData(id: string): Promise<PostResponse> {
  const BASE_API = process.env.NEXT_PUBLIC_API_URL;
  if (!BASE_API) throw new Error("API URL not defined");

  const res = await fetch(`${BASE_API}posts/${id}`);
  return res.json();
}

export default async function BlogPage({
  params,
}: {
  params: { slug: string };
}) {
  const postData = await fetchPostData(params.slug);

  return (
    <PostCard
      userId={postData.userId}
      id={postData.id}
      title={postData.title}
      body={postData.body}
    />
  );
}
