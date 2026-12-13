import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

// 클릭 수를 요청마다 새로 읽기 위해 동적 렌더링
export const dynamic = "force-dynamic";

export default async function Home() {
  const dbEnabled = Boolean(process.env.MONGODB_URI);
  const counts = dbEnabled ? await getClickCounts() : {};

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[420px] flex-col px-7 pb-10 pt-6 sm:pt-10">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="mt-6 sm:mt-10">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      </div>

      <ul className="mt-12 flex flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={dbEnabled ? counts[link.id] ?? 0 : undefined} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-16 text-center text-[11px] font-medium tracking-[0.2em] text-stone-400 dark:text-stone-500">링크나무</footer>
    </main>
  );
}
