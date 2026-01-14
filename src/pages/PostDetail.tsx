import { useParams, useOutletContext } from "react-router-dom";
import { Card } from "../components/ui/card";

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function PostDetail() {
  const { postId } = useParams<{ postId: string }>();
  const posts = useOutletContext<Post[]>();

  const post = posts.find((p) => p.id.toString() === postId);

  return (
    <div className="flex justify-center">
    <Card className="max-w-md w-fit p-10 bg-amber-100">
      <h3 className="text-xl font-bold">Post Detail</h3>
      <p>{post?.title}</p>
      <p>{post?.content}</p>
    </Card>
    </div>
  );
}
