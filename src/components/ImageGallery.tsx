import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Image {
  image_id: number;
  url: string;
  created_at: string;
  updated_at: string;
}

const ImageGallery = () => {
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/images/");
      const data = await response.json();

      if (data.success) {
        setImages(data.images);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to fetch images");
    } finally {
      setLoading(false);
    }
  };

  const deleteImage = async (imageId: number) => {
    try {
      const response = await fetch(`http://localhost:3000/images/${imageId}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (data.success) {
        setImages(images.filter(img => img.image_id !== imageId));
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to delete image");
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">Loading images...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-400">{error}</p>
        <button
          onClick={fetchImages}
          className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
        >
          Retry
        </button>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">No images uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <motion.div
            key={image.image_id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative group overflow-hidden rounded-lg border border-slate-800/80 bg-slate-950/80"
          >
            <img
              src={image.url}
              alt="Uploaded"
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button
                onClick={() => deleteImage(image.image_id)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
              <p className="text-xs text-slate-300 truncate">
                {new Date(image.created_at).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;