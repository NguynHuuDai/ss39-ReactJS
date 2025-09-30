import axios from "axios";
import { useState } from "react";

export default function UploadFile() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleChangeFile = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn file");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "NguyenDai");

    try {
      setIsUploading(true);
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dccczbgnc/image/upload", 
        formData
      );
      if (response.status === 200) {
        setImageUrl(response.data.secure_url);
      }
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      {isUploading && <div className="loader">Đang tải...</div>}
      <h2>Ảnh vừa upload</h2>
      {imageUrl && (
        <img src={imageUrl} height={200} width={200} alt="uploaded" />
      )}
      <input type="file" onChange={handleChangeFile} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
