'use client';

import { useState, useRef } from 'react';
import { Camera, X, Upload, Loader2 } from 'lucide-react';
import { uploadImage } from '@/lib/supabase';
import styles from './admin.module.css';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export default function ImageUploader({ images, onChange, maxImages = 5 }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadError('');

    const newImages: string[] = [];
    for (let i = 0; i < files.length && images.length + newImages.length < maxImages; i++) {
      const file = files[i];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files are allowed');
        continue;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('Image must be under 5MB');
        continue;
      }

      const url = await uploadImage(file);
      if (url) {
        newImages.push(url);
      } else {
        // If Supabase is not configured, create a local preview URL
        const localUrl = URL.createObjectURL(file);
        newImages.push(localUrl);
      }
    }

    onChange([...images, ...newImages]);
    setUploading(false);

    // Reset inputs
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className={styles.imageUploader}>
      <label className="input-label">Jersey Photos ({images.length}/{maxImages})</label>

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className={styles.imageGrid}>
          {images.map((url, i) => (
            <div key={i} className={styles.imagePreview}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`Jersey ${i + 1}`} className={styles.previewImg} />
              <button
                type="button"
                className={styles.removeImageBtn}
                onClick={() => removeImage(i)}
              >
                <X size={14} />
              </button>
              {i === 0 && <span className={styles.primaryBadge}>Primary</span>}
            </div>
          ))}
        </div>
      )}

      {/* Upload Buttons */}
      {images.length < maxImages && (
        <div className={styles.uploadActions}>
          {/* Camera — shows on mobile */}
          <button
            type="button"
            className={styles.uploadBtn}
            onClick={() => cameraInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 size={20} className={styles.spinner} /> : <Camera size={20} />}
            <span>Take Photo</span>
          </button>

          {/* Gallery / File picker */}
          <button
            type="button"
            className={styles.uploadBtn}
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 size={20} className={styles.spinner} /> : <Upload size={20} />}
            <span>Upload</span>
          </button>

          {/* Hidden file inputs */}
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            id="camera-input"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            id="file-input"
          />
        </div>
      )}

      {uploadError && <p className={styles.uploadError}>{uploadError}</p>}
      <p className={styles.uploadHint}>
        📸 On your phone? Tap &quot;Take Photo&quot; to use your camera directly.
      </p>
    </div>
  );
}
