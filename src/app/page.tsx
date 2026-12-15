import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// 클릭 수는 페이지가 열린 뒤 LinkList가 /api/clicks에서 한 번에 가져옴
export default function Home() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[420px] flex-col px-7 pb-10 pt-6 sm:pt-10">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="mt-6 sm:mt-10">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      </div>

      <LinkList links={profile.links} />

      <footer className="mt-auto pt-16 text-center text-[11px] font-medium tracking-[0.2em] text-stone-400 dark:text-stone-500">링크나무</footer>
    </main>
  );
}
