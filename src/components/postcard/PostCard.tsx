import React from "react";
import "./postcard.css"

interface PostCardProps {
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

const PostCard: React.FC<PostCardProps> = ({ firstName, lastName, email, image }) => {
  return (
    <div className="post-card">
      <img src={image} alt={`${firstName} ${lastName}`} className="user-img" />
      <h3>{firstName}</h3>
      <p>{lastName}</p>
      <small>{email}</small>
    </div>
  );
};

export default PostCard;