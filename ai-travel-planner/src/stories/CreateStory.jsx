import { useState } from "react";
import { db } from "../service/firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function CreateStory() {

  const navigate = useNavigate();

  const [story, setStory] = useState({
    title: "",
    location: "",
    image: "",
    description: "",
    author: ""
  });

  const handleChange = (e) => {
    setStory({
      ...story,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await addDoc(collection(db, "travelStories"), {
        ...story,
        createdAt: serverTimestamp()
      });

      alert("Story published successfully!");

      navigate("/travel-stories");

    } catch (error) {
      console.error("Error saving story:", error);
    }
  };

  return (

    <div className="max-w-3xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-8">
        ✍️ Share Your Travel Story
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        <input
          name="title"
          placeholder="Story Title"
          value={story.title}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={story.location}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={story.image}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          name="description"
          placeholder="Write your travel story..."
          rows="6"
          value={story.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="author"
          placeholder="Your Name"
          value={story.author}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <button
          type="submit"
          className="bg-[#1fa2da] text-white px-6 py-3 rounded-lg hover:opacity-90"
        >
          Publish Story
        </button>

      </form>

    </div>
  );
}

export default CreateStory;