// 'use client'

// import { useState } from 'react'
// import { Button } from '@/components/ui/button'

// interface SidebarProps {
//   language: string
//   setLanguage: (lang: string) => void
// }

// const languages = [
//   { code: 'en', label: 'English' },
//   { code: 'hi', label: 'हिंदी' },
//   { code: 'bn', label: 'বাংলা' },
//   { code: 'ta', label: 'தமிழ்' }
// ]

// const languageNames: { [key: string]: string } = {
//   en: 'English',
//   hi: 'Hindi',
//   bn: 'Bengali',
//   ta: 'Tamil'
// }

// export default function Sidebar({ language, setLanguage }: SidebarProps) {
//   const [showAbout, setShowAbout] = useState(false)

//   return (
//     <>
//       <div className="w-64 bg-card border-r border-border flex flex-col p-4 gap-4">
//         {/* Header */}
//         <div className="pb-4 border-b border-border">
//           <h1 className="text-xl font-semibold text-foreground">🚛 Truck Diagnostics AI</h1>
//         </div>

//         {/* Language Selector */}
//         <div className="flex flex-col gap-2">
//           <label className="text-sm font-medium text-muted-foreground">Language</label>
//           <select
//             value={language}
//             onChange={(e) => setLanguage(e.target.value)}
//             className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm cursor-pointer hover:border-primary transition-colors"
//           >
//             {languages.map(lang => (
//               <option key={lang.code} value={lang.code}>{lang.label}</option>
//             ))}
//           </select>
//         </div>

//         {/* Spacer */}
//         <div className="flex-1" />

//         {/* About Button */}
//         <Button
//           onClick={() => setShowAbout(true)}
//           variant="outline"
//           className="w-full justify-start"
//         >
//           ℹ️ About
//         </Button>
//       </div>

//       {/* About Modal */}
//       {showAbout && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-card rounded-xl p-6 max-w-md mx-4 shadow-lg border border-border">
//             <h2 className="text-lg font-semibold text-foreground mb-4">About Truck Diagnostics AI</h2>
//             <p className="text-sm text-muted-foreground mb-4">
//               A specialized AI diagnostic tool for commercial vehicles including Tata, Ashok Leyland, BharatBenz, and Volvo trucks and buses with Cummins/Tata Motors engines.
//             </p>
//             <p className="text-xs text-muted-foreground mb-6">
//               Enter any fault code to get probable causes, recommended solutions, and parts that may need replacement.
//             </p>
//             <button
//               onClick={() => setShowAbout(false)}
//               className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   )
// }
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  language: string
  setLanguage: (lang: string) => void
}

const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ta', label: 'தமிழ்' }
]

export default function Sidebar({ language, setLanguage }: SidebarProps) {
  const [showAbout, setShowAbout] = useState(false)

  return (
    <>
      <div className="w-64 bg-card border-r border-border flex flex-col p-4 gap-4">
        {/* Header */}
        <div className="pb-4 border-b border-border">
          <h1 className="text-xl font-semibold text-foreground">TurboGPT AI</h1>
        </div>

        {/* Language Selector */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-muted-foreground">Language</label>
          
          {/* FIX: Prevent hydration mismatch (bad extensions inject attributes) */}
          <select
            suppressHydrationWarning
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm cursor-pointer hover:border-primary transition-colors"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* About Button */}
        <Button
          onClick={() => setShowAbout(true)}
          variant="outline"
          className="w-full justify-start"
        >
          ℹ️ About
        </Button>
      </div>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 max-w-md mx-4 shadow-lg border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              About Truck Diagnostics AI
            </h2>

            <p className="text-sm text-muted-foreground mb-4">
              A specialized AI diagnostic tool for commercial vehicles including Tata, Ashok Leyland,
              BharatBenz, and Volvo trucks and buses with Cummins/Tata Motors engines.
            </p>

            <p className="text-xs text-muted-foreground mb-6">
              Enter any fault code to get probable causes, recommended solutions, and parts that may
              need replacement.
            </p>

            <button
              onClick={() => setShowAbout(false)}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
