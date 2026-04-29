import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">
        Photography Gallery
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Image
          src="/photo1.jpg"
          alt="Photo 1"
          width={500}
          height={300}
          className="rounded-lg"
        />

        <Image
          src="/photo2.jpg"
          alt="Photo 2"
          width={500}
          height={300}
          className="rounded-lg"
        />
      </div>
    </div>
  );
}