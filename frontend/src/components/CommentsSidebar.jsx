import React, { useState } from 'react';
import { Button } from './ui/button';
import { MessageCircle, ThumbsUp, Reply } from 'lucide-react';

const CommentsSidebar = ({ comments }) => {
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <div className="w-80 bg-white rounded-lg border border-gray-200 p-4 h-fit">
      {/* Comments Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          {comments.length} Comment{comments.length !== 1 ? 's' : ''}
        </h3>
      </div>

      {/* Comments List */}
      <div className="space-y-4 mb-6">
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No comments yet.</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="border-b border-gray-100 pb-3 last:border-b-0">
              <div className="flex items-start space-x-3">
                <img
                  src={comment.avatar}
                  alt={comment.author}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm text-gray-900">
                      {comment.author}
                    </span>
                    <span className="text-xs text-gray-500">
                      {comment.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">
                    {comment.content}
                  </p>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                      <Reply className="w-3 h-3" />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sign In to Comment */}
      <div className="text-center">
        <Button 
          onClick={() => setShowSignIn(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium"
        >
          Sign in to leave a comment
        </Button>
      </div>

      {/* Mock Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <h2 className="text-xl font-bold mb-4">Sign In</h2>
            <p className="text-gray-600 mb-4">This is a mock sign-in dialog for the demo.</p>
            <div className="flex space-x-3">
              <Button 
                onClick={() => setShowSignIn(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={() => setShowSignIn(false)}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsSidebar;