import { Card } from "@/components/ui/card";
import { Link, Outlet } from "react-router-dom";

interface Post {
  id: number;
  title: string;
  content: string;
}

const posts: Post[] = [
  {
    id: 1,
    title: "First Post",
    content:
      "Esse velit, assumenda fuga mollitia accusantium ab optio in possimus blanditiis at? Voluptatibus quibusdam sapiente doloribus recusandae culpa minus odit laborum harum?",
  },
  {
    id: 2,
    title: "Second Post",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit.accusantium ab optio in possimus blanditiis at? Voluptatibus quibusdam sapiente doloribus recusandae culpa minus odit laborum harum?",
  },
  {
    id: 3,
    title: "Third Post",
    content:
      "Consectetur adipisicing elit. Esse velit, assumenda fuga mollitia accusantium ab optio in possimus blanditiis at? Voluptatibus quibusdam sapiente doloribus recusandae culpa minus odit laborum harum?",
  },
];

export default function Posts() {
  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold mb-5">Posts Page</h1>
      <ul className="flex justify-center gap-5">
        {posts.map((post) => (
          <li key={post.id} className="mb-10">
            <Card className="max-w-xs w-fit p-5">
              <Link
                to={post.id.toString()}
                className="font-semibold hover:text-blue-500"
              >
                {post.title}
              </Link>
              <p className="truncate">{post.content}</p>
            </Card>
          </li>
        ))}
      </ul>
      <Outlet context={posts} />
    </div>
  );
}
