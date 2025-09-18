import React, { useState, useEffect } from "react";
import "./CampusGallery.css";
import { getGalleryData } from "../api/College";

const CampusGallery = ({ collegeId }) => {
  const [galleryData, setGalleryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFacility, setSelectedFacility] = useState(null);

  // STEP 1: Add state for the zoomed image URL
  const [zoomedImageUrl, setZoomedImageUrl] = useState(null);

  useEffect(() => {
    // ... (your existing useEffect code remains unchanged)
    if (!collegeId) {
      setLoading(false);
      return;
    }
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getGalleryData(collegeId);
        const facilitiesWithImages = data.filter(
          (facility) => facility.facility_images && facility.facility_images.length > 0
        );
        setGalleryData(facilitiesWithImages ?? []);
      } catch (err) {
        setError("Failed to fetch gallery images. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [collegeId]);

  const handleFacilityClick = (facility) => {
    setSelectedFacility(facility);
  };
  
  // Handlers to open and close the modal
  const openZoomModal = (imageUrl) => {
    setZoomedImageUrl(imageUrl);
  };

  const closeZoomModal = () => {
    setZoomedImageUrl(null);
  };

  if (loading) {
    return <div className="status-message"><h2>Loading Gallery... 🖼️</h2></div>;
  }

  if (error) {
    return <div className="status-message error"><h2>{error}</h2></div>;
  }

  return (
    <div className="gallery-container">
      {/* ... (h1 and p tags remain unchanged) ... */}
      <h1 className="gallery-title">Campus Gallery</h1>
      <p className="gallery-subtitle">
        Explore our beautiful campus, classrooms, and memorable events
      </p>

      <div className="scroll-container">
        {/* ... (scroll container code remains unchanged) ... */}
        {galleryData.length > 0 ? (
          galleryData.map((facility, index) => (
            <div 
              className="scroll-card" 
              key={index}
              onClick={() => handleFacilityClick(facility)}
            >
              <img 
                src={facility.facility_images[0].fi_image} 
                alt={facility.facility_name} 
              />
              <p className="scroll-title">{facility.facility_name}</p>
            </div>
          ))
        ) : (
          <p>No gallery images found for this college.</p>
        )}
      </div>

      {selectedFacility && (
        <div className="detailed-view-container">
          <h2 className="detailed-view-title">{selectedFacility.facility_name}</h2>
          <div className="image-grid">
            {selectedFacility.facility_images.map((image, idx) => (
              // STEP 2: Add onClick to each grid image
              <img 
                key={idx}
                src={image.fi_image}
                alt={`${selectedFacility.facility_name} image ${idx + 1}`}
                className="grid-image"
                onClick={() => openZoomModal(image.fi_image)} // This triggers the zoom
              />
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Add the modal overlay JSX */}
      {zoomedImageUrl && (
        <div className="zoom-modal-overlay" onClick={closeZoomModal}>
          <span className="close-button" onClick={closeZoomModal}>&times;</span>
          {/* Stop propagation to prevent closing modal when clicking the image itself */}
          <img 
            src={zoomedImageUrl} 
            alt="Zoomed view" 
            className="zoomed-image"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
};

export default CampusGallery;