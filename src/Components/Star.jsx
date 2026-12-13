import React from "react";

const Star = (prop) => {
  const rating = [1, 2, 3, 4, 5];
  return (
    <div>
      {rating.map((ratingData, idx) => {
        return (
          <div
            key={idx}
            className={`text-sm ${
              idx < reviewObj.rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            *
          </div>
        );
      })}
    </div>
  );
};

export default Star;
