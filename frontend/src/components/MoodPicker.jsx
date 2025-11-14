import React from 'react';

const moods = [
  { name: 'happy', emoji: '😊', color: 'from-yellow-400 to-orange-500' },
  { name: 'sad', emoji: '😢', color: 'from-blue-400 to-indigo-500' },
  { name: 'angry', emoji: '😠', color: 'from-red-400 to-red-600' },
  { name: 'bored', emoji: '😑', color: 'from-gray-400 to-gray-600' },
  { name: 'anxious', emoji: '😰', color: 'from-orange-400 to-red-500' },
  { name: 'excited', emoji: '🤩', color: 'from-pink-400 to-purple-500' },
  { name: 'calm', emoji: '😌', color: 'from-green-400 to-teal-500' },
  { name: 'tired', emoji: '😴', color: 'from-indigo-400 to-purple-500' }
];

const MoodPicker = ({ onSelectMood, selectedMood }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {moods.map((mood) => (
        <button
          key={mood.name}
          onClick={() => onSelectMood(mood.name)}
          className={`p-6 rounded-xl transition-all transform hover:scale-105 active:scale-95 ${
            selectedMood === mood.name
              ? `bg-gradient-to-br ${mood.color} shadow-lg scale-105`
              : 'bg-white bg-opacity-90 hover:bg-opacity-100 shadow-md'
          }`}
        >
          <div className="text-4xl mb-2">{mood.emoji}</div>
          <div className={`font-semibold capitalize ${
            selectedMood === mood.name ? 'text-white' : 'text-gray-700'
          }`}>
            {mood.name}
          </div>
        </button>
      ))}
    </div>
  );
};

export default MoodPicker;


