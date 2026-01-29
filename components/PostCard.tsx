import { PostResponse } from "@/lib/post";

export default function PostCard({
  userId = 0,
  id = 0,
  title = "Default title",
  body = "Default body",
}: PostResponse) {
  return (
    <article
      className="
        rounded-2xl border border-gray-200 bg-white p-5
        shadow-sm transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        cursor-pointer
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {title}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            By user {userId}
          </p>
        </div>

        <img
          alt="avatar"
          src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=160"
          className="size-14 rounded-full object-cover"
        />
      </div>

      {/* Body */}
      <p className="mt-4 line-clamp-2 text-sm text-gray-700">
        {body}
      </p>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between text-xs text-gray-500">
        <span>Post ID: {id}</span>
        <span>⏱ 12 min read</span>
      </div>
    </article>
  );
}
