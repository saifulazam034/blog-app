import Link from "next/link";

export default function Home() {
  return (
    <div className=" justify-center items-center text-center">
      <h1 className="text-3xl font-bold">Home Page</h1>

      <Link href="/blog">
        <button className="bg-blue-500 text-white px-4 py-2 mt-3 rounded-md hover:bg-blue-700">
          Go to Blog
        </button>
      </Link>
    </div>
  );
}