let posts = [
  { id: 1, title: "First Post", content: "hello saif" },
  { id: 2, title: "Second Post", content: "into the next js" },
];

export async function GET() {
  return Response.json(posts);
}


export async function POST(req: Request) {
  const body = await req.json();

  const newPost = {
    id: Date.now(),
    title: body.title,
    content: body.content,
  };

  posts.push(newPost);

  return Response.json(newPost);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  posts = posts.filter((post) => post.id !== id);

  return Response.json({
    message: "Post deleted successfully",
    remaining: posts,
  });
}