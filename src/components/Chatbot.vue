<template>
  <div class="chatbot-container">
    <!-- Mobile: opaque layer over the whole page so nothing shows behind the keyboard -->
    <Transition name="chat-fade">
      <div v-show="isOpen" class="chatbot-backdrop" aria-hidden="true"></div>
    </Transition>

    <!-- Chatbot Window -->
    <Transition name="chat-pop">
    <dialog
      v-show="isOpen"
      class="chatbot-window" 
      aria-labelledby="chatbot-title"
      aria-live="polite"
      open
    >
      <header class="chatbot-header">
        <h3 id="chatbot-title">{{ $t('chatbot.title') }}</h3>
        <button 
          class="chatbot-close" 
          @click="toggleChat"
          :aria-label="$t('chatbot.close')"
          type="button"
        >
          <i class="fas fa-times" aria-hidden="true"></i>
        </button>
      </header>
      
      <main 
        class="chatbot-messages" 
        ref="messagesContainer"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        <ChatMessage
          v-for="message in messages"
          :key="message.id"
          :message="message"
        />
        
        <div
          v-if="showSuggestions"
          class="chatbot-suggestions"
          role="group"
          :aria-label="$t('chatbot.suggestionsLabel')"
        >
          <button
            v-for="key in SUGGESTION_KEYS"
            :key="key"
            type="button"
            class="suggestion-chip"
            @click="sendText($t(`chatbot.suggestions.${key}`))"
          >
            {{ $t(`chatbot.suggestions.${key}`) }}
          </button>
        </div>

        <TypingIndicator v-if="isTyping" />
      </main>
      
      <footer class="chatbot-input">
        <form @submit.prevent="handleSendMessage" class="input-form">
          <input 
            v-model="currentMessage"
            :placeholder="$t('chatbot.placeholder')"
            :disabled="isTyping"
            class="message-input"
            type="text"
            aria-label="Type your message"
            maxlength="500"
          />
          <button 
            type="submit"
            class="chatbot-send" 
            :disabled="isTyping || !currentMessage.trim()"
            :aria-label="$t('chatbot.send')"
          >
            <i class="fas fa-paper-plane" aria-hidden="true"></i>
          </button>
        </form>
      </footer>
    </dialog>
    </Transition>

    <!-- Toggle Button -->
    <ChatbotToggle
      :is-open="isOpen"
      @toggle="toggleChat"
    />
  </div>
</template>

<script setup>
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import ChatMessage from './ChatMessage.vue'
import TypingIndicator from './TypingIndicator.vue'
import ChatbotToggle from './ChatbotToggle.vue'
import { useChatbot } from '@/composables/useChatbot'
import { useChatAPI } from '@/composables/useChatAPI'

const { t, locale } = useI18n()

const {
  isOpen,
  isTyping,
  currentMessage,
  messages,
  messagesContainer,
  addMessage,
  toggleChat,
  API_BASE_URL
} = useChatbot()

const { sendMessage } = useChatAPI(API_BASE_URL)

// Suggested questions under the welcome; they go away once the visitor asks anything
const SUGGESTION_KEYS = ['who', 'start', 'stack', 'contact']
const showSuggestions = computed(
  () => !isTyping.value && messages.value.length > 0 && !messages.value.some((m) => m.isUser)
)

const handleSendMessage = () => {
  const text = currentMessage.value.trim()
  if (!text) return
  currentMessage.value = ''
  sendText(text)
}

const sendText = async (userMessage) => {
  if (!userMessage || isTyping.value) return
  addMessage(userMessage, true)
  
  isTyping.value = true
  
  try {
    const response = await sendMessage(userMessage)
    
    // Simulate typing delay for better UX
    setTimeout(() => {
      isTyping.value = false
      addMessage(response)
    }, Math.random() * 1000 + 500) // 0.5-1.5s delay
    
  } catch (error) {
    console.error('Chatbot error:', error)
    
    setTimeout(() => {
      isTyping.value = false
      addMessage(t('chatbot.error'))
    }, 1000)
  }
}

// Keep the conversation; only the welcome message follows the new language
watch(locale, () => {
  if (messages.value.length > 0 && !messages.value[0].isUser) {
    messages.value[0].text = t('chatbot.welcome')
  }
})

// Mobile: lock page scroll and fit the window to the visible area (keyboard included)
const mobileQuery = window.matchMedia('(max-width: 768px)')

let frame = 0
const applyViewport = () => {
  frame = 0
  const vv = window.visualViewport
  const root = document.documentElement
  if (!vv || !isOpen.value || !mobileQuery.matches) {
    root.style.removeProperty('--chat-height')
    root.style.removeProperty('--chat-top')
    return
  }
  root.style.setProperty('--chat-height', `${Math.round(vv.height)}px`)
  root.style.setProperty('--chat-top', `${Math.round(vv.offsetTop)}px`)
}
// iOS fires resize/scroll many times while the keyboard slides: one update per frame
const syncViewport = () => {
  if (!frame) frame = requestAnimationFrame(applyViewport)
}

// overflow:hidden does not stop iOS from scrolling the page: pin the body instead
let lockedScrollY = null
const lockBody = (lock) => {
  const body = document.body
  if (lock && lockedScrollY === null) {
    lockedScrollY = window.scrollY
    Object.assign(body.style, { position: 'fixed', top: `-${lockedScrollY}px`, left: '0', right: '0', width: '100%' })
  } else if (!lock && lockedScrollY !== null) {
    const y = lockedScrollY
    lockedScrollY = null
    for (const p of ['position', 'top', 'left', 'right', 'width']) body.style.removeProperty(p)
    window.scrollTo({ top: y, behavior: 'instant' })
  }
}

const updateMobileState = () => {
  const lock = isOpen.value && mobileQuery.matches
  document.body.classList.toggle('chatbot-open', lock)
  lockBody(lock)
  applyViewport()
}

watch(isOpen, updateMobileState)

onMounted(() => {
  window.visualViewport?.addEventListener('resize', syncViewport)
  window.visualViewport?.addEventListener('scroll', syncViewport)
  mobileQuery.addEventListener('change', updateMobileState)
})

// Cleanup on unmount
onUnmounted(() => {
  isTyping.value = false
  window.visualViewport?.removeEventListener('resize', syncViewport)
  window.visualViewport?.removeEventListener('scroll', syncViewport)
  mobileQuery.removeEventListener('change', updateMobileState)
  cancelAnimationFrame(frame)
  lockBody(false)
  document.body.classList.remove('chatbot-open')
})
</script>

<style scoped>
.chatbot-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

.chatbot-window {
  position: absolute;
  bottom: 80px;
  right: 0;
  transform: translateX(-350px);
  width: 350px;
  height: 500px;
  max-height: calc(100vh - 120px);
  max-height: calc(100dvh - 120px);
  background: var(--surface);
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
}

.chatbot-backdrop {
  display: none;
}

/* Open/close: fade + small lift (uses `translate`, so the window's own transform is kept) */
.chat-pop-enter-active,
.chat-pop-leave-active {
  transition: opacity 0.2s ease, translate 0.2s ease;
}
.chat-pop-enter-from,
.chat-pop-leave-to {
  opacity: 0;
  translate: 0 12px;
}
.chat-fade-enter-active,
.chat-fade-leave-active {
  transition: opacity 0.2s ease;
}
.chat-fade-enter-from,
.chat-fade-leave-to {
  opacity: 0;
}

.chatbot-header {
  background: var(--primary-gradient);
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chatbot-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.chatbot-close {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.chatbot-close:hover {
  background: rgba(255, 255, 255, 0.1);
}

.chatbot-close:focus {
  outline: 2px solid rgba(255, 255, 255, 0.5);
  outline-offset: 2px;
}

.chatbot-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  scroll-behavior: smooth;
}

.chatbot-messages::-webkit-scrollbar {
  width: 6px;
}

.chatbot-messages::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.chatbot-messages::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.chatbot-messages::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.chatbot-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: -0.25rem 0 0.75rem calc(40px + 0.75rem); /* lines up with the bot bubble, past the avatar */
}

.suggestion-chip {
  min-height: 36px;
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--primary-color);
  border-radius: 999px;
  background: transparent;
  color: var(--primary-color);
  font: inherit;
  font-size: 0.85rem;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.2s, color 0.2s;
}

.suggestion-chip:hover,
.suggestion-chip:active {
  background: var(--primary-color);
  color: var(--on-primary);
}

.suggestion-chip:focus-visible {
  outline: 3px solid rgba(var(--purple-rgb), 0.3);
  outline-offset: 2px;
}

.chatbot-input {
  padding: 1rem;
  border-top: 1px solid var(--border);
}

.input-form {
  display: flex;
  gap: 0.5rem;
  flex: 1;
}

.message-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 25px;
  outline: none;
  font-size: 16px; /* below 16px iOS zooms in when the field gets focus */
  transition: border-color 0.2s;
  background: var(--surface);
  color: var(--text-color);
}

.message-input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(var(--purple-rgb), 0.1);
}

.message-input:disabled {
  opacity: 0.6;
  background: var(--background-secondary);
}

.chatbot-send {
  width: 44px;
  height: 44px;
  border: none;
  background: var(--primary-gradient);
  color: white;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  font-size: 1rem;
}

.chatbot-send:hover:not(:disabled) {
  filter: brightness(0.92);
  transform: scale(1.05);
}

.chatbot-send:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.chatbot-send:focus {
  outline: 3px solid rgba(var(--purple-rgb), 0.3);
  outline-offset: 2px;
}

/* Tablet responsivo */
@media (max-width: 1024px) {
  .chatbot-container {
    bottom: 15px;
    right: 15px;
  }
  
  .chatbot-window {
    width: 340px;
    height: 480px;
  }
}

/* Mobile: chat em tela cheia, acompanhando a área visível (teclado incluso) */
@media (max-width: 768px) {
  .chatbot-container {
    bottom: 15px;
    right: 15px;
  }

  .chatbot-window {
    position: fixed;
    top: var(--chat-top, 0px);
    left: 0;
    right: 0;
    width: 100%;
    height: 100vh;
    height: var(--chat-height, 100dvh);
    margin: 0;
    padding: 0;
    max-width: none;
    max-height: none;
    transform: none;
    border-radius: 0;
    box-shadow: none;
    border: none;
    z-index: 1100;
    background: var(--surface);
  }

  /* Covers the whole layout viewport, under the keyboard too, so the page never leaks */
  .chatbot-backdrop {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 100vh;
    height: 100lvh;
    background: var(--surface);
    z-index: 1099;
    touch-action: none;
  }

  /* Full screen: just fade, no lift (sliding while the keyboard moves looks shaky) */
  .chat-pop-enter-from,
  .chat-pop-leave-to {
    translate: none;
  }

  .chatbot-header {
    flex-shrink: 0;
    padding: 0.875rem 1rem;
    padding-top: max(0.875rem, env(safe-area-inset-top));
  }

  .chatbot-messages {
    min-height: 0;
    padding: 1rem;
    overscroll-behavior: contain;
  }

  .chatbot-input {
    flex-shrink: 0;
    padding: 0.75rem 1rem;
    padding-bottom: max(0.75rem, env(safe-area-inset-bottom));
  }

  .chatbot-suggestions {
    margin-left: 0;
  }

  .suggestion-chip {
    min-height: 40px;
    font-size: 0.9rem;
  }

  .message-input {
    min-width: 0;
    font-size: 16px; /* Previne zoom no iOS */
  }

  .chatbot-send {
    flex-shrink: 0;
  }
}

/* High DPI displays */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .chatbot-window {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  }
}

/* Modo escuro: cores vêm dos tokens do tema; só a barra de rolagem precisa de ajuste */
:global([data-theme="dark"]) .chatbot-messages::-webkit-scrollbar-track {
  background: var(--background-secondary);
}
:global([data-theme="dark"]) .chatbot-messages::-webkit-scrollbar-thumb {
  background: var(--border);
}

/* Reduzir movimento para usuários sensíveis */
@media (prefers-reduced-motion: reduce) {
  .chatbot-send,
  .chat-pop-enter-active,
  .chat-pop-leave-active,
  .chat-fade-enter-active,
  .chat-fade-leave-active {
    transition: none;
  }

  .chatbot-send:hover:not(:disabled) {
    transform: none;
  }
  
  .chatbot-messages {
    scroll-behavior: auto;
  }
}
</style>
