import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        // SVG와 외부 이미지(placehold.co는 SVG 반환)는 최적화 없이 그대로 표시
        unoptimized={image.endsWith(".svg") || image.startsWith("http")}
        className="h-28 w-28 rounded-full object-cover ring-4 ring-emerald-500/20"
      />
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{bio}</p>
    </section>
  );
}
