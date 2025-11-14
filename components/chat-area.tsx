// 'use client'

// import { useEffect, useRef } from 'react'
// import MessageBubble from '@/components/message-bubble'

// interface Message {
//   role: 'user' | 'assistant'
//   content: string
// }

// interface ChatAreaProps {
//   messages: Message[]
//   isLoading: boolean
// }

// export default function ChatArea({ messages, isLoading }: ChatAreaProps) {
//   const scrollRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
//   }, [messages, isLoading])

//   if (messages.length === 0) {
//     return (
//       <div className="flex-1 flex items-center justify-center px-4">
//         <div className="text-center">
//           <div className="text-5xl mb-4">🚛</div>
//           <h2 className="text-2xl font-semibold text-foreground mb-2">Truck Diagnostics AI</h2>
//           <p className="text-muted-foreground">Enter a fault code to get started</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
//       {messages.map((message, idx) => (
//         <MessageBubble key={idx} message={message} />
//       ))}
//       {isLoading && (
//         <div className="flex justify-start">
//           <div className="bg-secondary text-secondary-foreground rounded-2xl px-4 py-3 max-w-xs">
//             <div className="flex gap-2">
//               <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
//               <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0.1s' }} />
//               <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0.2s' }} />
//             </div>
//           </div>
//         </div>
//       )}
//       <div ref={scrollRef} />
//     </div>
//   )
// }
'use client'

import { useEffect, useRef } from 'react'
import MessageBubble from '@/components/message-bubble'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatAreaProps {
  messages: Message[]
  isLoading: boolean
}

export default function ChatArea({ messages, isLoading }: ChatAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">🚛</div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">TurboGPT AI</h2>
          <p className="text-muted-foreground">Enter a fault code to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
      {messages.map((message, idx) => (
        <MessageBubble key={idx} message={message} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="bg-secondary text-secondary-foreground rounded-2xl px-4 py-3 max-w-xs">
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>
      )}
      <div ref={scrollRef} />
    </div>
  )
}
