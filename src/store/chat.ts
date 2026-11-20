'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { Chat, ChatMessage, SchemeContext } from '@/types';

interface ChatStore {
  chats: Chat[];
  selectedChatId: string | null;
  selectedChat: Chat | undefined;
  pendingPrompt: string | null;
  addChat: (schemeContext?: SchemeContext) => string;
  removeChat: (id: string) => void;
  selectChat: (id: string) => void;
  addMessage: (chatId: string, message: ChatMessage) => void;
  editChatRole: (chatId: string, role: string) => void;
  setPendingPrompt: (prompt: string | null) => void;
  clearAll: () => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      chats: [],
      selectedChatId: null,
      selectedChat: undefined,
      pendingPrompt: null,

      addChat: (schemeContext?: SchemeContext) => {
        const id = uuidv4();
        const role = schemeContext ? `💬 ${schemeContext.schemeName}` : 'New Chat';
        const newChat: Chat = {
          id,
          role,
          content: [],
          schemeContext,
          createdAt: Date.now(),
        };
        set((state) => ({
          chats: [newChat, ...state.chats],
          selectedChatId: id,
          selectedChat: newChat,
        }));
        return id;
      },

      removeChat: (id: string) => {
        set((state) => {
          const newChats = state.chats.filter((c) => c.id !== id);
          const isSelected = state.selectedChatId === id;
          return {
            chats: newChats,
            selectedChatId: isSelected ? (newChats[0]?.id ?? null) : state.selectedChatId,
            selectedChat: isSelected ? newChats[0] : state.selectedChat,
          };
        });
      },

      selectChat: (id: string) => {
        set((state) => ({
          selectedChatId: id,
          selectedChat: state.chats.find((c) => c.id === id),
        }));
      },

      addMessage: (chatId: string, message: ChatMessage) => {
        set((state) => {
          const chats = state.chats.map((c) => {
            if (c.id !== chatId) return c;
            return { ...c, content: [...c.content, message] };
          });
          const selectedChat = chats.find((c) => c.id === chatId);
          return { chats, selectedChat };
        });
      },

      editChatRole: (chatId: string, role: string) => {
        set((state) => {
          const chats = state.chats.map((c) => {
            if (c.id !== chatId) return c;
            return { ...c, role };
          });
          const selectedChat = chats.find((c) => c.id === chatId);
          return { chats, selectedChat };
        });
      },

      setPendingPrompt: (pendingPrompt: string | null) => set({ pendingPrompt }),

      clearAll: () => set({ chats: [], selectedChatId: null, selectedChat: undefined, pendingPrompt: null }),
    }),
    {
      name: 'govai-chats',
      partialize: (state) => ({
        chats: state.chats,
        selectedChatId: state.selectedChatId,
        selectedChat: state.selectedChat,
      }),
    }
  )
);
