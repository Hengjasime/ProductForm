import { PostResponse } from '@/lib/post';
import Link from 'next/link';
import { use } from 'react';
import Cards from './Cards';

export function CardClientList({ fetchPost }: { fetchPost: Promise<PostResponse[]> }) {
  const posts = use(fetchPost);
  console.log(posts);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {posts.map((post, index) => (
        <Link key={index} href={`/dashboard/board/${post.id}`}>
          <Cards 
            key={post.id}
            userId={post.userId}
            id={post.id}
            title={post.title}
            body={post.body}
          />
        </Link>
      ))}
    </div>
  );
}
