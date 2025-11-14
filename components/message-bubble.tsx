// "use client"

// import { useState } from 'react'
// import ReactMarkdown from 'react-markdown'

// interface MessageBubbleProps {
//   message: {
//     role: 'user' | 'assistant'
//     content: string
//   }
// }

// export default function MessageBubble({ message }: MessageBubbleProps) {
//   const [isSpeaking, setIsSpeaking] = useState(false)

//   const handleSpeak = () => {
//     if ('speechSynthesis' in window) {
//       if (isSpeaking) {
//         window.speechSynthesis.cancel()
//         setIsSpeaking(false)
//       } else {
//         const utterance = new SpeechSynthesisUtterance(message.content)
//         utterance.onend = () => setIsSpeaking(false)
//         window.speechSynthesis.speak(utterance)
//         setIsSpeaking(true)
//       }
//     }
//   }

//   const isUser = message.role === 'user'

//   return (
//     <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-2`}>
//       <div
//         className={`max-w-lg rounded-2xl px-4 py-3 ${
//           isUser
//             ? 'bg-primary text-primary-foreground'
//             : 'bg-secondary text-secondary-foreground'
//         }`}
//       >
//         <div className="text-sm leading-relaxed">
//           {isUser ? (
//             message.content
//           ) : (
//             <ReactMarkdown className="prose prose-sm">{message.content}</ReactMarkdown>
//           )}
//         </div>
//         {!isUser && (
//           <button
//             onClick={handleSpeak}
//             className="mt-3 text-xs font-medium px-2 py-1 rounded hover:opacity-75 transition-opacity flex items-center gap-1"
//           >
//             {isSpeaking ? '⏹️' : '🔊'} {isSpeaking ? 'Stop' : 'Speak'}
//           </button>
//         )}
//       </div>
//     </div>
//   )
// }

"use client"

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

interface MessageBubbleProps {
  message: {
    role: 'user' | 'assistant'
    content: string
  }
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const isUser = message.role === 'user'

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel()
        setIsSpeaking(false)
      } else {
        const utterance = new SpeechSynthesisUtterance(message.content)
        utterance.onend = () => setIsSpeaking(false)
        window.speechSynthesis.speak(utterance)
        setIsSpeaking(true)
      }
    }
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-2`}>
      <div
        className={`max-w-lg rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        }`}
      >
        <div className="text-sm leading-relaxed">
          {isUser ? (
            message.content
          ) : (
            <div className="prose prose-sm">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && (
          <button
            onClick={handleSpeak}
            className="mt-3 text-xs font-medium px-2 py-1 rounded hover:opacity-75 transition-opacity flex items-center gap-1"
          >
            {isSpeaking ? '⏹️ Stop' : '🔊 Speak'}
          </button>
        )}
      </div>
    </div>
  )
}
