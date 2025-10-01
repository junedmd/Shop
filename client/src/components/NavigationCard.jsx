import React from "react";

const NavigationCard = ({ onPrev, onNext, onSkip, isFirst, isLast }) => {
  return (
    <div className="flex justify-between mt-6">
      <button disabled={isFirst} onClick={onPrev} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">
        Previous
      </button>
      
      <div className="flex gap-3">
        <button onClick={onSkip} className="px-4 py-2 bg-yellow-400 text-white rounded">Skip</button>
        <button onClick={onNext} className="px-4 py-2 bg-green-500 text-white rounded">
          {isLast ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default NavigationCard;
