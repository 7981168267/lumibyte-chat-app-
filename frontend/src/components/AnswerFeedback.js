import React, { useState } from 'react';

const AnswerFeedback = ({ messageId }) => {
  const [feedback, setFeedback] = useState(null);

  const handleFeedback = (type) => {
    setFeedback(type);
    // Here you could send feedback to the backend
    console.log(`Feedback for message ${messageId}: ${type}`);
  };

  return (
    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
      <button
        onClick={() => handleFeedback('like')}
        className={`p-2 rounded-xl transition-all duration-200 transform hover:scale-110 ${
          feedback === 'like'
            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 shadow-md'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400'
        }`}
        aria-label="Like this answer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
        </svg>
      </button>
      <button
        onClick={() => handleFeedback('dislike')}
        className={`p-2 rounded-xl transition-all duration-200 transform hover:scale-110 ${
          feedback === 'dislike'
            ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 shadow-md'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400'
        }`}
        aria-label="Dislike this answer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4a2 2 0 00-2-2h-1.064a2 2 0 00-1.561.742l-1.5 2A2 2 0 0010.5 6H10v8z" />
        </svg>
      </button>
    </div>
  );
};

export default AnswerFeedback;

