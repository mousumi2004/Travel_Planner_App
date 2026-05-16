import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../service/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

function StoryDetail() {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  const fetchStory = async () => {
    const docRef = doc(db, "travelStories", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setStory(docSnap.data());
    }
  };

  useEffect(() => {
    fetchStory();
  }, []);

  if (!story) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      <img
        src={story.image}
        alt={story.title}
        className="rounded-xl mb-6"
      />

      <h1 className="text-4xl font-bold mb-3">
        {story.title}
      </h1>

      <p className="text-gray-500 mb-6">
        📍 {story.location} • By {story.author}
      </p>

      <p className="text-lg leading-8 text-gray-700">
        {story.description}
      </p>

    </div>
  );
}

export default StoryDetail;