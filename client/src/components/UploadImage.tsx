import axios from "axios";
import React, { useRef, useState } from "react";
import { Cropper } from "react-cropper";
import "cropperjs/dist/cropper.css";

export default function UploadImage() {
  const [img, setImg] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const cropperRef = useRef<HTMLImageElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImg(reader.result as string);
    reader.readAsDataURL(file);
  };

  const saveImg = async () => {
    const cropper = (cropperRef.current as any)?.cropper;
    if (!cropper) return;

    cropper.getCroppedCanvas().toBlob(async (blob: Blob | null) => {
      if (!blob) return;

      const formData = new FormData();
      formData.append("file", blob);
      formData.append("upload_preset", "NguyenDai"); 

      try {
        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dccczbgnc/image/upload", 
          formData
        );
        setUrl(res.data.secure_url);
      } catch (error: any) {
        console.error("Upload error:", error.response?.data || error.message);
      }
    });
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Upload ảnh với Cropper & Cloudinary</h2>

      <input type="file" accept="image/*" onChange={handleFileChange} />

      {img && (
        <Cropper
          src={img}
          style={{ height: 300, width: "100%", marginTop: "20px" }}
          initialAspectRatio={1}
          guides={true}
          ref={cropperRef}
          viewMode={1}
          background={false}
          responsive={true}
          autoCropArea={1}
          checkOrientation={false}
        />
      )}

      {img && (
        <button onClick={saveImg} style={{ marginTop: "20px" }}>
          Lưu ảnh đã crop
        </button>
      )}

      <h3>Ảnh sau khi đã lưu</h3>
      {url && (
        <img
          src={url.replace("/upload/", "/upload/w_200,h_200,c_fill/")}
          alt="uploaded"
          style={{ marginTop: "10px", border: "1px solid #ddd" }}
        />
      )}
    </div>
  );
}
