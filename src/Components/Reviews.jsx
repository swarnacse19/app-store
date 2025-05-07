import React from "react";
import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";
import { FaRegStar, FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    image: user2,
    user: "Ayesha Rahman",
    app: "Trello",
    rating: 5,
    comment: "Amazing productivity app! Helped me manage my tasks efficiently.",
  },
  {
  id: 2,
  image: user1,
  user: "Rafiul Islam",
  app: "Clash Royale",
  rating: 4,
  comment: "Fun and addictive gameplay! Graphics are top-notch.",
},
  {
    id: 3,
    image: user3,
    user: "Tanvina Hossain",
    app: "Programming-hero",
    rating: 5,
    comment: "Best app for online learning. Easy UI and lots of content.",
  },
];

const Reviews = () => {
  return (
    <section className="p-10 bg-base-300 mt-20 rounded-lg">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">User Reviews</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <img src={review.image} alt="" className="w-50 mx-auto"/>
                <h3 className="text-lg font-semibold">{review.app}</h3>
                <p className="text-sm text-gray-500">by {review.user}</p>
                <p className="flex gap-2 text-yellow-500 text-xl"><FaStar></FaStar> <FaStar></FaStar> <FaStar></FaStar> <FaStar></FaStar> <FaRegStar /></p>
                <p className="mt-2 text-sm">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
