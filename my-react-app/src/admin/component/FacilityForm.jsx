import React, { useState, useEffect, useRef } from 'react';
// Import the specific API functions needed
import { createFacility, updateFacility } from '../../api/Facility'; // 👈 Adjust path as needed
import './FacilityForm.css'; // 👈 Make sure this CSS file uses the new class names too

const FacilityForm = ({ collegeId, existingFacility, onSave, onClose }) => {
    // === State Variables ===
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [imageFile, setImageFile] = useState(null);       // Stores the selected File object
    const [imagePreview, setImagePreview] = useState('');   // Stores the URL for image preview (temporary or existing)
    const [details, setDetails] = useState([{ heading: '', content: '' }]); // Array to hold {heading, content} objects

    // State for managing loading and error messages
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Ref to access the hidden file input element
    const fileInputRef = useRef(null);

    // Determine if the form is in 'edit' mode based on the presence of existingFacility prop
    const isEditing = Boolean(existingFacility);

    // === Effects ===
    // useEffect to populate the form fields when in 'edit' mode or reset when in 'add' mode
    useEffect(() => {
        if (isEditing && existingFacility) {
            // Populate form with data from existingFacility
            setTitle(existingFacility.title || '');
            setDescription(existingFacility.description || '');
            setCategory(existingFacility.category || '');
            setImagePreview(existingFacility.images || ''); // Display existing image URL
            // Ensure details is an array, provide default empty object if needed
            setDetails(
                existingFacility.facility_details?.length > 0
                    ? existingFacility.facility_details.map(d => ({ heading: d.heading || '', content: d.content || '' })) // Map to ensure structure
                    : [{ heading: '', content: '' }] // Default if no details exist
            );
            setImageFile(null); // Clear any previously selected file when starting edit
        } else {
            // Reset all fields for 'add' mode
            setTitle('');
            setDescription('');
            setCategory('');
            setImageFile(null);
            setImagePreview('');
            setDetails([{ heading: '', content: '' }]);
        }
        setError(''); // Clear any previous errors when the modal opens or switches mode
    }, [isEditing, existingFacility]); // Re-run this effect if the mode or the existing data changes

    // === Event Handlers ===

    // Handles changes in the image file input
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file); // Store the actual File object
            setImagePreview(URL.createObjectURL(file)); // Create a temporary URL for preview
        } else {
            // If the user cancels file selection, revert preview based on mode
            setImageFile(null);
            setImagePreview(isEditing ? existingFacility?.images || '' : '');
        }
        // IMPORTANT: Clear the file input's value. This allows the user
        // to select the *same file* again if they accidentally cancel.
        if (e.target) e.target.value = null;
    };

    // Handles changes in the heading or content fields for a specific detail row
    const handleDetailChange = (index, field, value) => {
        const updatedDetails = [...details]; // Create a copy of the details array
        // Update the specific field ('heading' or 'content') for the item at 'index'
        updatedDetails[index] = { ...updatedDetails[index], [field]: value };
        setDetails(updatedDetails); // Update the state
    };

    // Adds a new empty row for facility details
    const addDetailRow = () => {
        setDetails([...details, { heading: '', content: '' }]);
    };

    // Removes a detail row at a specific index
    const removeDetailRow = (index) => {
        if (details.length <= 1) return; // Don't remove the last row
        // Filter out the item at the specified index
        setDetails(details.filter((_, i) => i !== index));
    };

    // Handles the form submission (Save/Update button click)
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default browser form submission
        setError('');      // Clear previous errors
        setIsLoading(true); // Show loading state

        // --- Basic Frontend Validation ---
        if (!title.trim() || !category.trim()) {
            setError('Title and Category are required.');
            setIsLoading(false);
            return;
        }
        // Image is required only when adding a new facility
        if (!isEditing && !imageFile) {
             setError('Image is required when adding a new facility.');
             setIsLoading(false);
             return;
        }
        // --- End Validation ---

        // Prepare the data payload for the API
        const facilityData = {
            title,
            description,
            category,
            cid: collegeId, // Include the college ID from props
            // Filter out detail rows where both heading and content are empty before sending
            details: details.filter(d => (d.heading && d.heading.trim()) || (d.content && d.content.trim()))
        };

        try {
            let savedData;
            // Call the correct API function based on the mode
            if (isEditing) {
                savedData = await updateFacility(existingFacility.facility_id, facilityData, imageFile); // imageFile might be null if not changed
            } else {
                savedData = await createFacility(facilityData, imageFile); // imageFile is required here (validated above)
            }
            onSave(savedData); 
            onClose();         
        } catch (err) {
            console.error('Facility form submission error:', err);
            // Set a user-friendly error message, preferring the message from the API response
            setError(err.response?.data?.message || `Failed to ${isEditing ? 'update' : 'create'} facility. Please check console.`);
        } finally {
            setIsLoading(false); // Hide loading state regardless of success or failure
        }
    };

    // === JSX Rendering ===
    return (
        // Modal Overlay: Dims the background
        <div className="modal-overlay_facility"> {/* ADDED SUFFIX */}
            {/* Modal Content Box */}
            <div className="modal-content_facility form-modal_facility"> {/* ADDED SUFFIX */}
                {/* Close Button ('x') */}
                <button className="close-button_facility" onClick={onClose} disabled={isLoading} aria-label="Close modal">&times;</button> {/* ADDED SUFFIX */}

                {/* Modal Title: Changes based on mode */}
                <h2>{isEditing ? 'Edit Facility' : 'Add New Facility'}</h2>

                {/* Error Message Display Area */}
                {error && <p className="error-message_facility">{error}</p>} {/* ADDED SUFFIX */}

                {/* Form Element */}
                <form onSubmit={handleSubmit} className="modal-form_facility" noValidate> {/* ADDED SUFFIX */}

                    {/* Image Upload Section */}
                    <div className="form-group_facility image-upload-group_facility"> {/* ADDED SUFFIX */}
                        <label htmlFor="facilityImage">
                            Facility Image {isEditing ? '(Optional: Replace existing)' : (<span style={{color: 'red'}}>* (Required)</span>)}
                        </label>
                        {/* Hidden Actual File Input */}
                        <input
                            type="file"
                            id="facilityImage"
                            accept="image/*" // Restrict to image types
                            ref={fileInputRef} // Allows triggering click via ref
                            onChange={handleImageChange}
                            style={{ display: 'none' }} // Hide this input
                            disabled={isLoading}
                        />
                        {/* Clickable Preview/Placeholder Area */}
                        <div
                            className="image-preview-container_facility" // ADDED SUFFIX
                            onClick={() => !isLoading && fileInputRef.current?.click()} // Click triggers hidden input
                            role="button"
                            tabIndex={0} // Make it focusable
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') !isLoading && fileInputRef.current?.click();}} // Keyboard interaction
                            aria-label="Upload facility image"
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Facility Preview" className="image-preview_facility" /> // ADDED SUFFIX
                            ) : (
                                <div className="image-placeholder_facility">Click to upload image</div> // ADDED SUFFIX
                            )}
                        </div>
                    </div>

                    {/* Title Input */}
                    <div className="form-group_facility"> {/* ADDED SUFFIX */}
                        <label htmlFor="title">Title <span style={{color: 'red'}}>*</span></label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required // HTML5 validation
                            disabled={isLoading}
                            placeholder="e.g., Central Library"
                        />
                    </div>

                    {/* Category Input */}
                     <div className="form-group_facility"> {/* ADDED SUFFIX */}
                        <label htmlFor="category">Category <span style={{color: 'red'}}>*</span></label>
                        <input
                            type="text"
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required // HTML5 validation
                            disabled={isLoading}
                            placeholder="e.g., Academic, Sports, Hostel, Canteen"
                        />
                    </div>

                    {/* Description Textarea */}
                    <div className="form-group_facility"> {/* ADDED SUFFIX */}
                        <label htmlFor="description">Description (Optional)</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            disabled={isLoading}
                            placeholder="Provide a brief description of the facility"
                        />
                    </div>

                    {/* Facility Details Section - Dynamic Rows */}
                    <div className="form-group_facility details-group_facility"> {/* ADDED SUFFIX */}
                        <label>Facility Details (Optional)</label>
                        {/* Map over the 'details' array to render input pairs */}
                        {details.map((detail, index) => (
                            <div key={index} className="detail-row_facility"> {/* ADDED SUFFIX */}
                                <input
                                    type="text"
                                    placeholder="Heading (e.g., Capacity, Timings)"
                                    value={detail.heading}
                                    onChange={(e) => handleDetailChange(index, 'heading', e.target.value)}
                                    disabled={isLoading}
                                    className="detail-heading-input_facility" // ADDED SUFFIX
                                />
                                <textarea
                                    placeholder="Content (e.g., 200 students, 9 AM - 6 PM)"
                                    value={detail.content}
                                    onChange={(e) => handleDetailChange(index, 'content', e.target.value)}
                                    rows={2} // Keep textareas relatively small
                                    disabled={isLoading}
                                    className="detail-content-input_facility" // ADDED SUFFIX
                                />
                                {/* Show Remove button only if there is more than one row */}
                                {details.length > 1 && (
                                     <button
                                        type="button" // Prevent form submission
                                        className="remove-detail-button_facility" // ADDED SUFFIX
                                        onClick={() => removeDetailRow(index)}
                                        disabled={isLoading}
                                        aria-label={`Remove detail row ${index + 1}`}
                                    >
                                        &times; {/* Use 'x' as remove icon */}
                                    </button>
                                )}
                            </div>
                        ))}
                        {/* Button to Add More Detail Rows */}
                        <button
                             type="button" // Prevent form submission
                             className="add-detail-button_facility" // ADDED SUFFIX
                             onClick={addDetailRow}
                             disabled={isLoading}
                         >
                            + Add Detail Row
                        </button>
                    </div>

                    {/* Form Action Buttons (Save/Cancel) */}
                    <div className="form-actions_facility"> {/* ADDED SUFFIX */}
                        <button type="submit" className="save-button_facility" disabled={isLoading}> {/* ADDED SUFFIX */}
                            {isLoading ? 'Saving...' : (isEditing ? 'Update Facility' : 'Add Facility')}
                        </button>
                        <button type="button" className="cancel-button_facility" onClick={onClose} disabled={isLoading}> {/* ADDED SUFFIX */}
                            Cancel
                        </button>
                    </div>
                </form>
            </div> {/* End modal-content_facility */}
        </div> // End modal-overlay_facility
    );
};

export default FacilityForm;