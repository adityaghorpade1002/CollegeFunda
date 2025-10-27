// src/components/GalleryImagesForm.jsx
import React, { useState, useEffect, useRef } from 'react';
import { getGalleryImages, addGalleryImage, deleteGalleryImage } from '../../api/Gallery';
import './Gallery.css'; // Re-use your modal CSS


const Spinner = () => <div className="spinner-small"></div>;

const GalleryImagesForm = ({ gallery, onClose }) => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true); // For fetching images
    const [uploading, setUploading] = useState(false); // For uploading a new image
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    // Fetch images when the modal opens
    useEffect(() => {
        const fetchImages = async () => {
            if (!gallery?.cfaid) return;
            
            setLoading(true);
            try {
                const fetchedImages = await getGalleryImages(gallery.cfaid);
                setImages(fetchedImages || []);
            } catch (err) {
                console.error("Failed to fetch images:", err);
                setError("Could not load images.");
            } finally {
                setLoading(false);
            }
        };
        fetchImages();
    }, [gallery.cfaid]);

    // Handler for when a new file is selected
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setError('');

        const formData = new FormData();
        // 'image' must match the key in your Multer middleware
        formData.append('image', file); 

        try {
            // Call the API function from api/Gallery.js
            const newImage = await addGalleryImage(gallery.cfaid, formData);
            
            // Add new image to the state to update the UI
            setImages(prevImages => [...prevImages, newImage]);
        } catch (err) {
            console.error("Failed to upload image:", err);
            setError("Image upload failed. Please try again.");
        } finally {
            setUploading(false);
            // Clear the file input so the same file can be selected again
            if(fileInputRef.current) {
                fileInputRef.current.value = null;
            }
        }
    };

    // Handler for deleting an image
    const handleDelete = async (imageId) => {
        if (!window.confirm("Are you sure you want to delete this image?")) return;

        try {
            // imageId is 'fid'
            await deleteGalleryImage(imageId); 
            
            // Remove image from state to update the UI
            setImages(prevImages => prevImages.filter(img => img.fid !== imageId));
        } catch (err) {
            console.error("Failed to delete image:", err);
            alert("Could not delete image. Please try again.");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content modal-lg"> {/* modal-lg makes it wider */}
                <div className="modal-header">
                    <h2>Manage Images for: {gallery.facility_name}</h2>
                    <button onClick={onClose} className="modal-close-btn">&times;</button>
                </div>
                
                <div className="modal-body">
                    {error && <p className="error-message">{error}</p>}
                    
                    {/* Image Upload Section */}
                    <div className="gallery-upload-section">
                        <h3>Upload New Image</h3>
                        <input 
                            type="file" 
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleFileChange} 
                            disabled={uploading}
                        />
                        {uploading && <Spinner />}
                    </div>

                    <hr />

                    {/* Image Grid Section */}
                    <h3>Existing Images</h3>
                    <div className="gallery-image-grid">
                        {loading ? (
                            <Spinner />
                        ) : images.length > 0 ? (
                            images.map(image => (
                                <div key={image.fid} className="gallery-image-card">
                                    <img src={image.fi_image} alt="Gallery item" />
                                    <button 
                                        onClick={() => handleDelete(image.fid)} 
                                        className="gallery-delete-btn"
                                    >
                                        &times;
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p>No images found for this gallery.</p>
                        )}
                    </div>
                </div>

                <div className="modal-footer">
                    <button type="button" onClick={onClose} className="btn-save">
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GalleryImagesForm;