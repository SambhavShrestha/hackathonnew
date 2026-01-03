import { useState } from 'react';
import { notices as initialNotices } from '../data/noticedata.js';

export function Notices() {
  // Only keep the notices state
  const [notices] = useState(
    initialNotices.map((n) => ({
      ...n,
      createdAt: new Date(),
    }))
  );

  // Helper function to display time ago
  function timeAgo(date) {
    const diff = (new Date() - date) / 1000;
    if (diff < 60) return `${Math.floor(diff)}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  return (
    // Sidebar safe + top padding
    <div className="ml-64 md:ml-40 px-4 pt-28 bg-green-50 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-6 text-green-800">
        📢 Notices Feed
      </h1>

      {/* Notice list */}
      <div className="space-y-5 max-w-3xl mx-auto">
        {notices.length === 0 ? (
          <p className="text-center text-green-400 italic">No notices yet.</p>
        ) : (
          notices.map((notice) => (
            <div
              key={notice.id}
              className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Header: avatar + meta */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center font-bold text-white text-lg mr-4">
                  {notice.description.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <p className="font-semibold text-green-900 m-0">Admin</p>
                  <p className="text-green-400 text-sm">{timeAgo(notice.createdAt)}</p>
                </div>
              </div>

              {/* Notice content */}
              <div className="text-green-900 whitespace-pre-wrap">
                {notice.description}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
