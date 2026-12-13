import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 부드러운 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(150,90,60,0.35)] ring-1 ring-white/80 dark:bg-white/10 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] dark:ring-white/10">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={120}
          height={120}
          priority
          // SVG와 외부 이미지(placehold.co는 SVG 반환)는 최적화 없이 그대로 표시
          unoptimized={image.endsWith(".svg") || image.startsWith("http")}
          className="h-[120px] w-[120px] rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">
        {bio}
      </p>
    </section>
  );
}
