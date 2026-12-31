import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  currentUser,
  title = "",
  followedAuthors,
  muted,
  onToggleMute,
  onToggleFollow,
  onLike,
  onAddComment,
  onToggleBookmark,
  onShare,
  onOpenMapLocation,
}) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="ig-feed">
      {title ? (
        <div className="ig-feed-heading">
          <h2>{title} ({posts.length} bài viết)</h2>
        </div>
      ) : null}
      <div className="ig-feed-stream">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            isFollowing={followedAuthors.includes(post.author)}
            muted={muted}
            onToggleMute={onToggleMute}
            onToggleFollow={onToggleFollow}
            onLike={onLike}
            onAddComment={onAddComment}
            onToggleBookmark={onToggleBookmark}
            onShare={onShare}
            onOpenMapLocation={onOpenMapLocation}
          />
        ))}
      </div>
    </section>
  );
}

export default NewsFeed;
