import { Link } from "react-router-dom";

function StoryCard({ story }) {
  return (
    <Link to={`/story/${story.id}`} className="story-card">

      <div className="story-image-wrapper">
        <img
          src={story.image}
          alt={story.title}
          className="story-image"
        />
      </div>

      <div className="story-content">

        <h2 className="story-title">
          {story.title}
        </h2>

        <p className="story-location">
          📍 {story.location}
        </p>

        <p className="story-description">
          {story.description?.slice(0, 120)}...
        </p>

        <div className="story-footer">

          <span className="story-author">
            By {story.author}
          </span>

          <span className="story-read">
            Read Story →
          </span>

        </div>

      </div>

    </Link>
  );
}

export default StoryCard;