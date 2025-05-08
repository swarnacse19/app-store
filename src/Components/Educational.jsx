import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router';

function Educational() {

    const [eduApps, setEduApps] = useState([]);
    const navigate = useNavigate();
    
      useEffect(() => {
        fetch("./appsData.json")
          .then((res) => res.json())
          .then((data) => {
            const edu = data.filter((app) => app.category === "Education");
            setEduApps(edu);
          });
      }, []);
  return (
    <div className="mt-20 p-10 bg-base-300 rounded-lg">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">
            Educational Apps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {eduApps.map((app) => (
              <div onClick={() => navigate(`/app/${app.id}`)}
                key={app.id}
                className="bg-white border border-gray-400 shadow-md rounded-lg p-4"
              >
                <img
                  src={app.thumbnail}
                  alt={app.name}
                  className="h-50 object-cover w-full mx-auto rounded mb-8"
                />
                <h2 className="text-lg font-semibold mt-2 mb-2">{app.name}</h2>
                <p className="text-yellow-500 font-bold flex gap-3">
                  <FaStar size={20} /> {app.rating}
                </p>
                <p className="text-neutral-500 font-medium">
                  Downloads: {app.downloads}
                </p>
              </div>
            ))}
          </div>
        </div>
  );
}

export default Educational;