import { useState } from "react";
import API from "../services/api";

function FileUpload({
  endpoint,
  label,
  accept,
  onUpload,
}) {
  const [uploading, setUploading] = useState(false);

  const uploadFile = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);

      const response = await API.post(
        endpoint,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      onUpload(response.data.url);
    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">

      <label className="block text-sm font-semibold">
        {label}
      </label>

      <input
        type="file"
        accept={accept}
        onChange={uploadFile}
        className="block w-full text-sm text-gray-300"
      />

      {uploading && (
        <p className="text-red-500">
          Uploading...
        </p>
      )}

    </div>
  );
}

export default FileUpload;