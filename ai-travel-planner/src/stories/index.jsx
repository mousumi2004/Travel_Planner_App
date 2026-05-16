import { useEffect, useState } from "react";
import StoryCard from "./StoryCard";
import { db } from "../service/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import "./styles.css";
import { Link } from "react-router-dom";

function Stories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "travelStories"));

      const storyList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setStories(storyList);
    } catch (error) {
      console.error("Error fetching stories:", error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <div className="stories-container">

      {/* Hero Section */}
      <div className="stories-hero">

        <h1>🌍 Travel Stories</h1>

        <p>
            Discover real travel experiences shared by explorers around the world.
        </p>

        <Link to="/create-story">
            <button className="mt-6 bg-[#1fa2da] text-white px-6 py-2 rounded-lg hover:scale-105 transition">
            Share Your Story ✍️
            </button>
        </Link>

      </div>

      {/* Stories Grid */}
      <div className="stories-grid">

        {loading && (
          <p className="text-center text-gray-500">Loading stories...</p>
        )}

        {!loading && stories.length === 0 && (
          <p className="text-center text-gray-500">
            No stories yet. Be the first to share!
          </p>
        )}

        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}

      </div>
    </div>
  );
}

export default Stories;