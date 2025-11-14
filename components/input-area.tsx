// 'use client'

// import { useState } from 'react'
// import { Button } from '@/components/ui/button'

// interface InputAreaProps {
//   onSendMessage: (message: string) => void
//   isLoading: boolean
// }

// export default function InputArea({ onSendMessage, isLoading }: InputAreaProps) {
//   const [input, setInput] = useState('')

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (input.trim() && !isLoading) {
//       onSendMessage(input)
//       setInput('')
//     }
//   }

//   return (
//     <div className="border-t border-border bg-card p-4">
//       <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Enter fault code…"
//           disabled={isLoading}
//           className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
//         />
//         <Button
//           type="submit"
//           disabled={isLoading || !input.trim()}
//           className="px-6"
//         >
//           {isLoading ? '⏳' : '📤'} Send
//         </Button>
//       </form>
//     </div>
//   )
// }
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface InputAreaProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export default function InputArea({ onSendMessage, isLoading }: InputAreaProps) {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input)
      setInput('')
    }
  }

  return (
    <div className="border-t border-border bg-card p-4">
      <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter fault code…"
          disabled={isLoading}
          className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
        />
        <Button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-6"
        >
          {isLoading ? '⏳' : '📤'} Send
        </Button>
      </form>
    </div>
  )
}
