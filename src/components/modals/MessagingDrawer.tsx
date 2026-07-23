import React, { useState } from 'react';
import { Conversation, ChatMessage } from '../../types';
import { X, Send, Paperclip, ShieldCheck, DollarSign, UserCheck, Briefcase } from 'lucide-react';

interface MessagingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: Conversation[];
  onSendMessage: (conversationId: string, text: string, senderId: string, senderName: string, senderAvatar: string) => void;
  currentUserId: string;
  currentUserName: string;
  currentUserAvatar: string;
}

export const MessagingDrawer: React.FC<MessagingDrawerProps> = ({
  isOpen,
  onClose,
  conversations,
  onSendMessage,
  currentUserId,
  currentUserName,
  currentUserAvatar
}) => {
  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || '');
  const [textInput, setTextInput] = useState('');

  if (!isOpen) return null;

  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || !activeConv) return;

    onSendMessage(
      activeConv.id,
      textInput,
      currentUserId,
      currentUserName,
      currentUserAvatar
    );

    setTextInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-stone-900 border-l border-stone-200 dark:border-stone-800 h-full flex flex-col shadow-2xl text-stone-900 dark:text-stone-100">
        
        {/* Header */}
        <div className="p-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-extrabold text-sm">Direct Messages & Escrow Quotes</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Layout: Sidebar Conv List + Active Chat Area */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Conv List */}
          <div className="w-1/3 border-r border-stone-200 dark:border-stone-800 overflow-y-auto bg-stone-50 dark:bg-stone-900/50">
            {conversations.map((conv) => {
              const otherName = conv.participant1Id === currentUserId ? conv.participant2Name : conv.participant1Name;
              const otherAvatar = conv.participant1Id === currentUserId ? conv.participant2Avatar : conv.participant1Avatar;

              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`w-full text-left p-3 border-b border-stone-200 dark:border-stone-800 flex items-center gap-3 transition ${
                    activeConvId === conv.id ? 'bg-amber-100/70 dark:bg-amber-950/60 font-bold' : 'hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <img src={otherAvatar} alt={otherName} className="w-9 h-9 rounded-full object-cover border border-amber-500 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">{otherName}</div>
                    <div className="text-[10px] text-stone-500 truncate">{conv.lastMessage}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chat Thread */}
          {activeConv ? (
            <div className="flex-1 flex flex-col justify-between bg-white dark:bg-stone-900">
              
              {/* Conv Header */}
              <div className="p-3 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between bg-stone-50 dark:bg-stone-800/60">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    {activeConv.jobTitle || 'General Contract Inquiry'}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Escrow Protected Chat
                </span>
              </div>

              {/* Messages Thread */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {activeConv.messages.map((msg) => {
                  const isMe = msg.senderId === currentUserId;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] text-stone-400 mb-1">
                        <span>{msg.senderName}</span> • <span>{msg.timestamp}</span>
                      </div>

                      <div
                        className={`max-w-xs sm:max-w-md p-3 rounded-2xl text-xs leading-relaxed ${
                          isMe
                            ? 'bg-amber-700 text-white rounded-br-none'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-bl-none border border-stone-200 dark:border-stone-700'
                        }`}
                      >
                        {msg.text}

                        {msg.isOfferQuote && (
                          <div className="mt-2 pt-2 border-t border-amber-600/50 text-[11px] font-bold flex items-center justify-between">
                            <span>Contract Offer Quote:</span>
                            <span className="text-amber-200 font-extrabold">${msg.quoteAmount?.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input Area */}
              <form onSubmit={handleSend} className="p-3 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2 bg-stone-50 dark:bg-stone-900">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Type contract message or proposal details..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white transition shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6 text-stone-400 text-xs">
              Select a conversation to view contract chat.
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
