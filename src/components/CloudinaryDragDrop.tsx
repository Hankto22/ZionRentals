import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";

const CloudinaryDragDrop = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLoading(true);
    setProgress(0);
    setError(null);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // Upload to Cloudinary using unsigned preset
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "react_unsigned"); // your preset

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) {
        throw new Error(`Cloudinary upload failed: ${res.statusText}`);
      }

      const data = await res.json();
      setProgress(100);

      // Save image URL in database
      const saveRes = await fetch("http://localhost:3000/images/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: data.secure_url }),
      });

      const saveData = await saveRes.json();

      if (!saveRes.ok || !saveData.success) {
        throw new Error(saveData.message || "Failed to save image to database");
      }

      setImageUrl(data.secure_url);
    } catch (error: any) {
      console.error("Upload failed:", error);
      setError(error.message || "Upload failed");
      clearInterval(progressInterval);
    } finally {
      setLoading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
  });

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <div
        {...getRootProps()}
        style={{
          padding: "40px",
          border: "2px dashed #888",
          borderRadius: "10px",
          textAlign: "center",
          cursor: "pointer",
          background: isDragActive ? "#f0f0f0" : "white",
        }}
      >
        <input {...getInputProps()} />
        {isDragActive ? (
          <p>Drop the image here…</p>
        ) : (
          <p>Drag & drop or click to upload</p>
        )}
      </div>

      {loading && (
        <div className="mt-4">
          <p className="text-sm text-slate-300 mb-2">Uploading… {progress}%</p>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-900/20 border border-red-500/50 rounded-lg">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {imageUrl && (
        <div style={{ marginTop: "20px" }}>
          <img src={imageUrl} alt="Uploaded" style={{ width: "100%" }} />
          <p style={{ wordBreak: "break-all" }}>{imageUrl}</p>
        </div>
      )}
    </div>
  );
};

export default CloudinaryDragDrop;