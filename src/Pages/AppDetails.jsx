import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData, useParams } from 'react-router';

function AppDetails() {
  const { id } = useParams();
  const data = useLoaderData();
  const single = data.find((app) => app.id === id);
  const {
    name, developer, banner, downloads, category,
    rating, description, features
  } = single;

  const [isInstalled, setIsInstalled] = useState(false);
  const [hasInstalledOnce, setHasInstalledOnce] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState('');
  const [reviews, setReviews] = useState([]);

  const handleInstallToggle = () => {
    setIsInstalled((prev) => {
      const newState = !prev;
      if (newState) setHasInstalledOnce(true); 
      return newState;
    });
  };

  const handleReviewSubmit = () => {
    if (!hasInstalledOnce) {
      alert("You must install the app first to submit a review.");
      return;
    }

    if (!reviewText.trim() || !reviewRating || reviewRating < 1 || reviewRating > 5) {
      alert("Please enter a valid review and rating (1-5).");
      return;
    }

    const newReview = {
      text: reviewText,
      rating: reviewRating
    };

    setReviews([...reviews, newReview]);
    setReviewText('');
    setReviewRating('');
  };

  return (
    <div>
        <Helmet>,
            <title>AppDetails</title>
        </Helmet>
        <div className="max-w-4xl mx-auto p-4 border-2 mb-10 mt-10 bg-white shadow-md rounded-lg">
      <img src={banner} alt={name} className="w-full h-64 object-cover rounded mb-6" />
      <h2 className="text-3xl font-bold mb-2">{name}</h2>
      <p className="text-gray-600 mb-2 font-semibold">Developer: {developer}</p>
      <p className="text-gray-600 mb-2 font-semibold">Category: {category}</p>
      <p className="text-yellow-500 font-semibold mb-2">Rating: {rating}</p>
      <p className="text-gray-600 font-semibold mb-2">Downloads: {downloads}</p>
      <p className="text-gray-800 font-semibold mb-4">{description}</p>
      <div className="flex gap-5 my-3">
            <span>Features :</span>
            {features.map((day) => (
              <button className="bg-amber-100 px-3 border border-orange-400 rounded-xl text-orange-500">
                {day}
              </button>
            ))}
          </div>

      <button
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        onClick={handleInstallToggle}
      >
        {isInstalled ? 'Uninstall' : 'Install'}
      </button>

      <div className="mt-10">
        <h3 className="text-xl font-bold mb-2">Submit a Review</h3>
        <textarea
          className="w-full border rounded p-2 mb-2"
          rows="3"
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        ></textarea>
        <input
          type="text"
          className="border rounded p-2 w-full mb-2"
          placeholder="Rating (1 to 5)"
          value={reviewRating}
          onChange={(e) => setReviewRating(e.target.value)}
        />
        <button
          onClick={handleReviewSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Submit Review
        </button>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-bold mb-2">User Reviews</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet.</p>
        ) : (
          <ul className="space-y-4">
            {reviews.map((review, index) => (
              <li key={index} className="border p-3 rounded bg-gray-100">
                <p className="text-gray-800">{review.text}</p>
                <p className="text-yellow-600 font-semibold">Rating: {review.rating} / 5</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
    </div>
  );
}

export default AppDetails;
