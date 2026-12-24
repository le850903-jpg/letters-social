import { getAvatarUrl } from '../utils/avatars';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function getPosts(signal) {
  const response = await fetch(API_URL + '?_limit=5', { signal });
  if (!response.ok) throw new Error('Không tải được bài viết');
  const data = await response.json();
  // Ánh xạ dữ liệu API về đúng cấu trúc PostCard.
  return data.map(item => {
    const author = `Thành viên ${item.userId}`;
    return {
      id: `api-${item.id}`,
      author,
      avatar: getAvatarUrl(author),
      topic: 'Công nghệ',
      category: 'Công nghệ',
      time: 'API',
      location: 'JSONPlaceholder API',
      mediaType: 'text',
      imageUrl: '',
      videoUrl: '',
      content: item.body,
      likes: 0,
      liked: false,
      bookmarks: 0,
      bookmarked: false,
      shares: 0,
      comments: [],
      source: 'api',
    };
  });
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) throw new Error('Gửi bài viết thất bại');
  return response.json();
}
