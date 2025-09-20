// api/Placement.js

import axios from 'axios';

const parsePackage = (pkgString) => {
  if (typeof pkgString !== 'string') return 0;
  const match = pkgString.match(/\d+\.?\d*/);
  return match ? parseFloat(match[0]) : 0;
};

export const getPlacementData = async (cid) => {
  try {
    const response = await axios.get(`http://localhost:3001/api/placements/${cid}`);
    const rawCourseData = response.data;

    const validPlacements = rawCourseData
      .filter(course => course.placement)
      .map(course => course.placement);

    if (validPlacements.length === 0) {
      return {
        averagePackage: 0,
        highestPackage: 0,
        latestPlacementRate: "0%",
        recruiterCount: 0,
        recruiters: [],
        yearWiseData: [],
        internshipSupport: "Information not available.",
      };
    }

    let highestPackage = 0;
    let totalAveragePackage = 0;
    // CHANGED: Use a Map to store unique companies with their logos
    let uniqueRecruitersMap = new Map();
    let yearMap = {};

    validPlacements.forEach(placement => {
      const currentHighest = parsePackage(placement.highest_package);
      if (currentHighest > highestPackage) {
        highestPackage = currentHighest;
      }

      totalAveragePackage += parsePackage(placement.average_package);

      if (placement.company_placement) {
        placement.company_placement.forEach(item => {
          if (item.companies_list && item.companies_list.company_name) {
            // CHANGED: Store both name and logo in the Map
            uniqueRecruitersMap.set(item.companies_list.company_name, {
              name: item.companies_list.company_name,
              logo: item.companies_list.company_logo // Store the logo URL
            });
          }
        });
      }

      if (placement.placement_percentage) {
        placement.placement_percentage.forEach(pp => {
          if (!yearMap[pp.year]) {
            yearMap[pp.year] = { totalPercent: 0, count: 0 };
          }
          yearMap[pp.year].totalPercent += parsePackage(pp.percentage);
          yearMap[pp.year].count++;
        });
      }
    });

    const averagePackage = totalAveragePackage / validPlacements.length;

    const yearWiseData = Object.keys(yearMap).map(year => ({
      year: year,
      percentage: Math.round(yearMap[year].totalPercent / yearMap[year].count),
    })).sort((a, b) => b.year - a.year);

    const latestPlacementRate = yearWiseData.length > 0 ? yearWiseData[0].percentage : 0;

    // CHANGED: Convert the Map values to an array for recruiters
    const recruitersArray = Array.from(uniqueRecruitersMap.values());

    return {
      averagePackage: averagePackage.toFixed(1),
      highestPackage: highestPackage.toFixed(1),
      latestPlacementRate: `${latestPlacementRate}%`,
      recruiterCount: recruitersArray.length, // Count based on the array length
      recruiters: recruitersArray.slice(0, 12), // Get the first 12 companies
      yearWiseData: yearWiseData,
      internshipSupport: validPlacements[0]?.internship_support || "Comprehensive support provided."
    };

  } catch (error) {
    console.error("API Error fetching placement data:", error);
    throw error;
  }
};