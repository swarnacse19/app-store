// src/pages/Developers.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

const developers = [
  {
    id: 1,
    name: "Zihad hossain",
    bio: "Mobile-first apps for productivity.",
    website: "https://fumbling-example.surge.sh",
    totalApps: 5,
  },
  {
    id: 2,
    name: "Mahbub Hossain",
    bio: "We love building minimalist tools.",
    website: "https://learned-grape.surge.sh",
    totalApps: 8,
  },
];

export default function Developers() {
  return (
    <div className="p-6">
      <Helmet>,
            <title>Developers</title>
        </Helmet>
      <h1 className="text-3xl font-bold mb-4">App Developers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {developers.map((dev) => (
          <div key={dev.id} className="card bg-base-300 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{dev.name}</h2>
              <p>{dev.bio}</p>
              <p className="text-sm text-gray-500">Apps: {dev.totalApps}</p>
              <div className="card-actions justify-end">
                <a href={dev.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-primary">
                  Visit Website
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
