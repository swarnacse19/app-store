import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router';

function Trending() {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('./appsData.json')
      .then(res => res.json())
      .then(data => {
        const topApps = data
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 4);
        setApps(topApps);
      });
  }, []);

  return (
    <div className='mt-20'>
        <h2 className='text-3xl font-bold text-center text-blue-600 mb-10'>Trending Apps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {apps.map(app => (
        <div onClick={() => navigate(`/app/${app.id}`)} key={app.id} className="bg-white border border-gray-400 shadow-md rounded-lg p-4">
          <img src={app.thumbnail} alt={app.name} className="w-full h-40 object-cover rounded" />
          <h2 className="text-lg font-semibold mt-2 mb-2">{app.name}</h2>
          <p className="text-sm text-gray-600 mb-2">{app.category}</p>
          <p className="text-yellow-500 font-bold flex gap-3"> <FaStar size={20}/> {app.rating}</p>
          <p className='text-neutral-500 font-medium'>Downloads: {app.downloads}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Trending;
