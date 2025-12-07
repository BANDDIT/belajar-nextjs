import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "@/lib/api"
import PostList from "@/components/PostList"

export default async function Page() {
  const posts = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisan</h2>
        <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio officia voluptatem odio eligendi vitae ex excepturi omnis accusamus ut quisquam?</p>
      </div>
      <PostList posts={posts}/>
    </>
  );
}
