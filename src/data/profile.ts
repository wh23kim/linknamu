export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 프로필과 링크는 여기서 수정하세요. id는 클릭 수 집계의 키로 쓰이므로 바꾸지 마세요.
// TODO: 아래 값은 화면 확인용 더미 데이터입니다. 실제 내용으로 교체하세요.
export const profile: Profile = {
  name: "김우현",
  bio: "AI 인재| 요즘 클로드 코드에 관심이 많아요",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "💻 깃허브", url: "https://github.com/wh23kim" },
    { id: "blog", title: "📗 블로그", url: "https://blog.naver.com/woohyunkim_" },
    { id: "email", title: "✉️ 이메일", url: "mailto:wh23.kim@gmail.com" },
    { id: "instagram", title: "📸 인스타그램", url: "https://www.instagram.com/w._.h109/" },
  ],
};
