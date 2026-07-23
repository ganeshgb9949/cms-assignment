import { useState } from "react";

function CreatePage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Page Saved Successfully!");

    console.log({
      title,
      slug,
      content,
    });

    setTitle("");
    setSlug("");
    setContent("");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-6">
        Create New Page
      </h1>

      <form onSubmit={handleSubmit}>

        <label className="font-semibold">Page Title</label>

        <input
          className="w-full border p-3 rounded mt-2 mb-5"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter page title"
        />

        <label className="font-semibold">Slug</label>

        <input
          className="w-full border p-3 rounded mt-2 mb-5"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="about-us"
        />

        <label className="font-semibold">Content</label>

        <textarea
          rows="10"
          className="w-full border p-3 rounded mt-2 mb-5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your content here..."
        />

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          type="submit"
        >
          Save Page
        </button>

      </form>

    </div>
  );
}

export default CreatePage;