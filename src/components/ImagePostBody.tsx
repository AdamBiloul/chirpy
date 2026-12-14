import "./ImagePostBody.css";
import { PostBody } from "./PostBody";

interface ImagePostBodyProps {
  content: string;
  imageUrl: string;
}

export function ImagePostBody({
  content,
  imageUrl,
}: ImagePostBodyProps) {
  return (
    <div>
      <PostBody content={content} />

      <img
        className="post-image"
        src={imageUrl}
        alt={content}
        loading="lazy"
      />
    </div>
  );
}