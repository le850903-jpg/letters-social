import { useState } from "react";
import { getAvatarUrl, getInitials } from "../utils/avatars";

function Avatar({ name = "", src = "", className = "ig-avatar-sm", alt }) {
  const [imgError, setImgError] = useState(false);
  const avatarSrc = getAvatarUrl(name, src);

  return (
    <span className={className}>
      {avatarSrc && !imgError ? (
        <img
          src={avatarSrc}
          alt={alt ?? name}
          className="ig-avatar-img"
          onError={() => setImgError(true)}
        />
      ) : (
        getInitials(name)
      )}
    </span>
  );
}

export default Avatar;
