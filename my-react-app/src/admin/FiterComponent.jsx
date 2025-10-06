import React, { useState, useEffect, useRef } from 'react';
import './style/FilterComponent.css'; // We'll add new styles


const SearchableMultiSelect = ({ title, options, selected, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelection = (option) => {
        if (selected.includes(option)) {
            onChange(selected.filter(item => item !== option));
        } else {
            onChange([...selected, option]);
        }
    };

    return (
        <div className="searchable-multiselect" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="multiselect-button">
                {title} {selected.length > 0 && `(${selected.length})`}
            </button>
            {isOpen && (
                <div className="multiselect-dropdown">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="multiselect-search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="multiselect-options">
                        {filteredOptions.map(option => (
                            <label key={option} className="multiselect-option">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(option)}
                                    onChange={() => handleSelection(option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const FilterComponent = ({ options, onFilterChange }) => {
    const [selectedCourses, setSelectedCourses] = useState([]);
    const [selectedCities, setSelectedCities] = useState([]);
    const [selectedProgrammes, setSelectedProgrammes] = useState([]);
    const [minRating, setMinRating] = useState(0);

    // --- Effect to notify parent of changes ---
    useEffect(() => {
        onFilterChange({
            courses: selectedCourses,
            cities: selectedCities,
            programmes: selectedProgrammes,
            rating: minRating,
        });
    }, [selectedCourses, selectedCities, selectedProgrammes, minRating, onFilterChange]);
    
    return (
        <div className="filters-container">
            <span><b>Filters : </b></span>
            <SearchableMultiSelect 
                title="Select Courses"
                options={options.courses}
                selected={selectedCourses}
                onChange={setSelectedCourses}
            />
            <SearchableMultiSelect 
                title="Select Cities"
                options={options.cities}
                selected={selectedCities}
                onChange={setSelectedCities}
            />
            <SearchableMultiSelect 
                title="Select Programmes"
                options={options.programmes}
                selected={selectedProgrammes}
                onChange={setSelectedProgrammes}
            />
            
            <div className="filter-group">
                <select 
                    className="rating-select"
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                >
                    <option value="0">Any Rating</option>
                    <option value="1">1+ Star</option>
                    <option value="2">2+ Stars</option>
                    <option value="3">3+ Stars</option>
                    <option value="4">4+ Stars</option>
                </select>
            </div>
        </div>
    );
};

export default FilterComponent;