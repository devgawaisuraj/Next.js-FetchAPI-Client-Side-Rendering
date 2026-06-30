import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <Link href="/productlist">
        Go to Product List Using Client Side Rendering
      </Link>
      <br></br>
      <br></br>
      <Link href="/productlistssr">
        Go to Product List Using Server Side Rendering
      </Link>
    </div>
  );
}
