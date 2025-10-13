import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-center sm:text-left">
          Welcome to <span className="text-blue-600">Next.js</span> 
        </h1>
        </main>
    </>
  );
}
