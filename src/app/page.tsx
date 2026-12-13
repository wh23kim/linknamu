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
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-6 sm:py-12">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="mt-4">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      </div>

      <ul className="mt-8 flex flex-col gap-3">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={dbEnabled ? counts[link.id] ?? 0 : undefined} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-12 text-center text-xs text-neutral-400">링크나무</footer>
    </main>
  );
}
