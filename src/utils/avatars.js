export const DEFAULT_USER_AVATAR = "./images/avatar-me.jpg";

const AUTHOR_AVATARS = {
  "letters.social": DEFAULT_USER_AVATAR,
  "Nguyễn Minh Anh": "./images/avatar-1.jpg",
  "Trần Quốc Bảo": "./images/avatar-2.jpg",
  "Lê Hoài Nam": "./images/avatar-3.jpg",
  "Phạm Thu Hà": "./images/avatar-4.jpg",
  "Võ Gia Huy": "./images/avatar-5.jpg",
};

const POOL_AVATARS = [
  "./images/avatar-1.jpg",
  "./images/avatar-2.jpg",
  "./images/avatar-3.jpg",
  "./images/avatar-4.jpg",
  "./images/avatar-5.jpg",
];

export function getInitials(name = "") {
  return name
    .trim()
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "U";
}

export function getAvatarUrl(name = "", explicitAvatar = "") {
  if (explicitAvatar) return explicitAvatar;
  if (AUTHOR_AVATARS[name]) return AUTHOR_AVATARS[name];

  // Deterministically map API or renamed authors to a consistent avatar.
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return POOL_AVATARS[hash % POOL_AVATARS.length];
}
