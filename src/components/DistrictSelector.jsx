import React, { useEffect, useState } from "react";
import { fetchDistricts } from "../api";

const DistrictSelector = ({ onSelect }) => {
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetchDistricts()
      .then((data) => setDistricts(data))
      .catch((err) => console.error("Districts API Error:", err));
  }, []);

  return (
    <div>
      <select
        className="border border-gray-400 rounded-lg px-4 py-2"
        onChange={(e) => e.target.value && onSelect(e.target.value)}
      >
        <option value="">Select a District</option>
        {districts.map((d, i) => (
          <option key={i} value={d.name}>
            {d.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DistrictSelector;
