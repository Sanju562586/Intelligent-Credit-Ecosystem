import { useState, useEffect } from 'react';

// A list of tips to simulate the AI's response
const mockTips = [
  "Your spending on 'Food' is 15% lower than last month. Keep it up!",
  "You've paid all your bills on time! This is great for your credit score.",
  "Try setting a small savings goal this week, like ₹500. Every bit helps!",
  "I noticed you have 3 subscriptions. Are you still using all of them?",
  "A good credit score can help you get lower interest rates on future loans."
];

/**
 * A custom hook to simulate fetching a dynamic tip from an external API.
 */
export function useDynamicTip() {
  const [tip, setTip] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a network request
    const fetchTip = () => {
      setLoading(true);
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * mockTips.length);
        setTip(mockTips[randomIndex]);
        setLoading(false);
      }, 1500); // 1.5 second delay
    };

    fetchTip();
  }, []); // Empty array means this runs once on component mount

  return { tip, loading };
}