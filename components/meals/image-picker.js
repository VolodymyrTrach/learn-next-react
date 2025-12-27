'use client';
import React, { useRef, useState } from 'react';
import styles from './image-picker.module.css';
import Image from 'next/image';

export default function ImagePicker({ onImagePicked, label, name }) {
  const fileInputRef = useRef();
  const [preview, setPreview] = useState(null);

  function handlePickImage() {
    fileInputRef.current.click();
  }

  function handleFileChange(event) {
    const file = event.target.files[0];
    if (!file) {
      setPreview(null);
      return
    };

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      if (onImagePicked) {
        onImagePicked(file);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>
      <div>
        <input
          className={styles.input}
          type="file"
          id={name}
          name={name}
          accept="image/png, image/jpeg"
          ref={fileInputRef}
          onChange={handleFileChange}
          required
        />

      </div>
      <div className={styles.preview}>
        {!preview && <p>No image picked yet.</p>}
        {preview && (
          <Image src={preview} alt="Preview" fill />
        )}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handlePickImage}
      >
        Pick an Image
      </button>
    </div>
  );
}