function makeCardSvg(title, subtitle, bg1, bg2, badge) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#g)"/>
    <circle cx="670" cy="140" r="140" fill="rgba(255,255,255,0.12)"/>
    <circle cx="130" cy="680" r="170" fill="rgba(255,255,255,0.08)"/>
    <rect x="64" y="64" width="180" height="44" rx="22" fill="rgba(0,0,0,0.28)"/>
    <text x="154" y="93" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="20" font-weight="700">${badge}</text>
    <text x="64" y="390" fill="#ffffff" font-family="Arial,sans-serif" font-size="48" font-weight="800">${title}</text>
    <text x="64" y="452" fill="rgba(255,255,255,0.88)" font-family="Arial,sans-serif" font-size="28" font-weight="500">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_IMAGES = [
  {
    label: "Ảnh bàn học AI",
    url: "./images/post-3.jpg",
  },
  {
    label: "Mẫu React",
    url: makeCardSvg("React &amp; JSX", "Hôm nay bắt đầu học React!", "#833ab4", "#fd1d1d", "REACT 19"),
  },
  {
    label: "Mẫu State",
    url: makeCardSvg("useState &amp; UI", "State thay đổi, giao diện cập nhật.", "#ec4899", "#f59e0b", "HOOKS"),
  },
];

export const SAMPLE_VIDEOS = [
  {
    label: "Video 1",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    label: "Video 2",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    avatar: "./images/avatar-1.jpg",
    time: "08:30",
    location: "Phòng Lab Ứng dụng Web",
    content: "Hôm nay bắt đầu học React! #reactjs #webdev",
    likes: 4,
    liked: false,
    topic: "Học tập",
    category: "Học tập",
    mediaType: "image",
    imageUrl: SAMPLE_IMAGES[1].url,
    videoUrl: "",
    bookmarks: 2,
    bookmarked: false,
    shares: 1,
    source: "local",
    comments: [
      { id: 101, author: "Trần Quốc Bảo", text: "Cố lên bạn ơi, React viết component rất gọn!" },
    ],
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    avatar: "./images/avatar-2.jpg",
    time: "09:15",
    location: "TP. Hồ Chí Minh",
    content: "Mình vừa tạo Component đầu tiên. #component #frontend",
    likes: 7,
    liked: false,
    topic: "Công nghệ",
    category: "Công nghệ",
    mediaType: "video",
    imageUrl: "",
    videoUrl: SAMPLE_VIDEOS[0].url,
    bookmarks: 5,
    bookmarked: false,
    shares: 3,
    source: "local",
    comments: [],
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    avatar: "./images/avatar-3.jpg",
    time: "10:00",
    location: "Thư viện trường",
    content: "Props giúp tái sử dụng giao diện. #props #cleancode",
    likes: 2,
    liked: false,
    topic: "Học tập",
    category: "Học tập",
    mediaType: "image",
    imageUrl: "./images/post-3.jpg",
    videoUrl: "",
    bookmarks: 1,
    bookmarked: false,
    shares: 0,
    source: "local",
    comments: [],
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    avatar: "./images/avatar-4.jpg",
    time: "11:20",
    location: "Studio Code",
    content: "State thay đổi, giao diện cập nhật. #useState #hooks",
    likes: 9,
    liked: false,
    topic: "Công nghệ",
    category: "Công nghệ",
    mediaType: "image",
    imageUrl: SAMPLE_IMAGES[2].url,
    videoUrl: "",
    bookmarks: 6,
    bookmarked: false,
    shares: 4,
    source: "local",
    comments: [],
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    avatar: "./images/avatar-5.jpg",
    time: "13:45",
    location: "Letters Social",
    content: "Cùng xây dựng Letters Social Mini! #letterssocial #instagram",
    likes: 3,
    liked: false,
    topic: "Chia sẻ",
    category: "Chia sẻ",
    mediaType: "video",
    imageUrl: "",
    videoUrl: SAMPLE_VIDEOS[1].url,
    bookmarks: 3,
    bookmarked: false,
    shares: 2,
    source: "local",
    comments: [],
  },
];
