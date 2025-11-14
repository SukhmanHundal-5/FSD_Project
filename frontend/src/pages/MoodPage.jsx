import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MoodPicker from '../components/MoodPicker';
import ChallengeCard from '../components/ChallengeCard';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config/api';

const MoodPage = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const fetchChallenge = async (mood) => {
    setLoading(true);
    setMessage('');
    try {
      const response = await axios.post(`${API_URL}/api/getChallenge`, {
        mood
      });
      setChallenge(response.data.challenge);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to fetch challenge');
    } finally {
      setLoading(false);
    }
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setChallenge(null);
    fetchChallenge(mood);
  };

  const handleComplete = async () => {
    if (!challenge || !selectedMood) return;

    setCompleting(true);
    try {
      const response = await axios.post(`${API_URL}/api/completeChallenge`, {
        mood: selectedMood,
        challenge: challenge.text
      });
      
      setMessage(`Challenge completed! 🔥 Your streak: ${response.data.moodStreak} days`);
      setChallenge(null);
      setSelectedMood(null);
      
      // Refresh user data to update streak
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to complete challenge');
    } finally {
      setCompleting(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            How are you feeling today?
          </h1>
          <p className="text-white text-opacity-90 text-lg">
            Select your mood and get a personalized challenge
          </p>
        </div>

        <div className="bg-white bg-opacity-95 rounded-2xl shadow-2xl p-8 mb-6">
          <MoodPicker onSelectMood={handleMoodSelect} selectedMood={selectedMood} />
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
            <p className="text-white mt-4">Finding your perfect challenge...</p>
          </div>
        )}

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('Failed') 
              ? 'bg-red-50 border border-red-200 text-red-700'
              : 'bg-green-50 border border-green-200 text-green-700'
          }`}>
            {message}
          </div>
        )}

        {challenge && !loading && (
          <ChallengeCard
            challenge={challenge}
            onComplete={handleComplete}
            loading={completing}
          />
        )}

        {user && user.moodStreak > 0 && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 text-center text-white shadow-lg">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold mb-1">{user.moodStreak} Day Streak!</div>
            <div className="text-sm opacity-90">Keep it up! You're doing amazing!</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodPage;

