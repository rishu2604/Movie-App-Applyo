import Image from "next/image";

export default function Header() {
  return (
    <Image
      src="/applyo-logo.webp"
      alt="Header Image"
      width={150}
      height={70}
      className="object-cover ml-8 mt-4"
    />
  );
}
