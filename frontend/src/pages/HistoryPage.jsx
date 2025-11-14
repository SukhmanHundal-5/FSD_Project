import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config/api';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [moodStreak, setMoodStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/history`);
      setHistory(response.data.history);
      setMoodStreak(response.data.moodStreak);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMoodEmoji = (mood) => {
    const emojis = {
      happy: '😊',
      sad: '😢',
      angry: '😠',
      bored: '😑',
      anxious: '😰',
      excited: '🤩',
      calm: '😌',
      tired: '😴'
    };
    return emojis[mood] || '😊';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
          <p className="text-white mt-4">Loading your history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Your Challenge History</h1>
          {moodStreak > 0 && (
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl px-6 py-3 text-white shadow-lg mb-4">
              <span className="text-2xl font-bold">🔥 {moodStreak} Day Streak!</span>
            </div>
          )}
          <p className="text-white text-opacity-90 text-lg">
            You've completed {history.length} challenge{history.length !== 1 ? 's' : ''}
          </p>
        </div>

        {history.length === 0 ? (
          <div className="bg-white bg-opacity-95 rounded-2xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No challenges yet</h3>
            <p className="text-gray-600 mb-6">Start completing challenges to see your history here!</p>
            <a
              href="/mood"
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              Go to Mood Page
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-95 rounded-xl shadow-lg p-6 transform transition-all hover:scale-105"
              >
                <div className="flex items-start">
                  <div className="text-4xl mr-4">{getMoodEmoji(item.mood)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                        {item.mood}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {formatDate(item.date)}
                      </span>
                    </div>
                    <p className="text-gray-800 text-lg">{item.challenge}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;

