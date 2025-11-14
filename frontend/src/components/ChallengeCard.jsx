import React from 'react';

const ChallengeCard = ({ challenge, onComplete, loading }) => {
  if (!challenge) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 transform transition-all hover:scale-105">
      <div className="flex items-start mb-4">
        <div className="text-4xl mr-4">✨</div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Your Challenge</h3>
          <p className="text-gray-700 text-lg leading-relaxed">{challenge.text}</p>
        </div>
      </div>
      
      <button
        onClick={onComplete}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        {loading ? 'Completing...' : 'Mark Complete ✓'}
      </button>
    </div>
  );
};

export default ChallengeCard;


