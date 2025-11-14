// 'use client'

// import { useState, useRef, useEffect } from 'react'
// import Sidebar from '@/components/sidebar'
// import ChatArea from '@/components/chat-area'
// import InputArea from '@/components/input-area'
// import ThemeToggle from '@/components/theme-toggle'

// export default function Home() {
//   const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])
//   const [isLoading, setIsLoading] = useState(false)
//   const [language, setLanguage] = useState('en')
//   const chatEndRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
//   }, [messages])

//   const handleSendMessage = async (faultCode: string) => {
//     if (!faultCode.trim()) return

//     const userMessage = { role: 'user' as const, content: faultCode }
//     setMessages(prev => [...prev, userMessage])
//     setIsLoading(true)

//     try {
//       const response = await fetch('/api/diagnose', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ faultCode, language })
//       })

//       if (!response.ok) throw new Error('Failed to get diagnosis')
      
//       const data = await response.json()
//       setMessages(prev => [...prev, { role: 'assistant', content: data.diagnosis }])
//     } catch (error) {
//       setMessages(prev => [...prev, { 
//         role: 'assistant', 
//         content: 'Sorry, I could not diagnose the fault code. Please try again.' 
//       }])
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className="flex h-screen bg-background">
//       <ThemeToggle />
//       <Sidebar language={language} setLanguage={setLanguage} />
//       <div className="flex flex-col flex-1">
//         <ChatArea messages={messages} isLoading={isLoading} />
//         <div ref={chatEndRef} />
//         <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
//       </div>
//     </div>
//   )
// }
'use client'

import { useState, useRef, useEffect } from 'react'
import Sidebar from '@/components/sidebar'
import ChatArea from '@/components/chat-area'
import InputArea from '@/components/input-area'
import ThemeToggle from '@/components/theme-toggle'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [language, setLanguage] = useState('en')
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  // Auto-scroll on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (faultCode: string) => {
    if (!faultCode.trim()) return

    const userMessage: Message = {
      role: 'user',
      content: faultCode
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faultCode, language })
      })

      if (!response.ok) {
        throw new Error('Failed to get diagnosis')
      }

      const data = await response.json()

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: data.diagnosis }
      ])

    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I could not diagnose the fault code. Please try again.'
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <ThemeToggle />

      <Sidebar language={language} setLanguage={setLanguage} />

      <div className="flex flex-col flex-1 mt-20">
        <ChatArea messages={messages} isLoading={isLoading} />

        <div ref={chatEndRef} />

        <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  )
}
