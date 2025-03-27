import Link from "next/link";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc)[0...12]{_id, title, slug, publishedAt}`;

const options = { next: { revalidate: 30 } };

export default async function IndexPage() {
  const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 text-white p-8">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-100">
          My Project
        </h1>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {posts.map((post) => (
            <li key={post._id}>
              <Link href={`/${post.slug.current}`} className="block">
                <div className="w-full h-[220px] bg-opacity-10 backdrop-blur-md bg-gray-800 border border-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col justify-between relative">
                  <h2 className="text-xl font-bold text-gray-50">
                    {post.title}
                  </h2>
                  <p className="text-gray-300 text-sm">
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </p>
                  <div className="mt-4">
                    <button
                      className="w-full py-2 text-sm font-semibold text-white rounded-lg transition duration-300 
                      bg-blue-500 hover:bg-blue-600"
                    >
                      Read More →
                    </button>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
