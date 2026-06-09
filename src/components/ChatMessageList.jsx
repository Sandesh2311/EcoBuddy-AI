import PropTypes from 'prop-types';
import { Bot, User } from 'lucide-react';

export default function ChatMessageList({ chatMessages, loading, listRef }) {
  return (
    <div
      ref={listRef}
      className="h-[29rem] overflow-y-auto p-5"
      role="log"
      aria-live="polite"
      aria-atomic="false"
      aria-busy={loading}
      aria-label="Chat messages"
    >
      <div className="grid gap-4">
        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-white">
                <Bot size={18} aria-hidden="true" />
              </span>
            )}
            <div className={`chat-bubble ${message.role === 'user' ? 'chat-user' : 'chat-assistant'}`}>
              {message.text}
            </div>
            {message.role === 'user' && (
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ocean text-white">
                <User size={18} aria-hidden="true" />
              </span>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white">
              <Bot size={18} aria-hidden="true" />
            </span>
            <div className="chat-bubble chat-assistant">
              <span className="inline-flex gap-1" aria-label="EcoBuddy is typing">
                <span className="typing-dot" />
                <span className="typing-dot animation-delay-150" />
                <span className="typing-dot animation-delay-300" />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

ChatMessageList.propTypes = {
  chatMessages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      role: PropTypes.oneOf(['assistant', 'user']).isRequired,
      text: PropTypes.string.isRequired,
    }),
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  listRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
};

ChatMessageList.defaultProps = {
  listRef: null,
};
