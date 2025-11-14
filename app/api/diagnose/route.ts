// import { GoogleGenerativeAI } from '@google/generative-ai'

// const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '')

// const languageMap: { [key: string]: string } = {
//   en: 'English',
//   hi: 'Hindi',
//   bn: 'Bengali',
//   ta: 'Tamil'
// }

// export async function POST(request: Request) {
//   try {
//     const { faultCode, language = 'en' } = await request.json()

//     if (!faultCode) {
//       return Response.json({ error: 'Fault code is required' }, { status: 400 })
//     }

//     if (!process.env.GOOGLE_API_KEY) {
//       return Response.json({ error: 'API key not configured' }, { status: 500 })
//     }

//     const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' })

//     const languageName = languageMap[language] || 'English'

// //     const prompt = `You are a truck & bus fault-code diagnostic assistant for Tata Motors, Ashok Leyland, BharatBenz, Volvo, and Cummins engines.

// // Given the fault code: ${faultCode}

// // Provide ONLY in ${languageName}:
// // 1. Probable causes (2-3 bullet points)
// // 2. Recommended solutions (2-3 bullet points)
// // 3. Parts that may need replacement (list specific parts if applicable)

// // Format as clear bullet points. Do NOT add disclaimers or warnings.`
//     const prompt = `You are a professional truck & bus fault-code diagnostic assistant specializing in Tata Motors, Ashok Leyland, BharatBenz, Volvo, and Cummins engines.

// Given the fault code: ${faultCode}

// Provide the response ONLY in ${languageName}, following this structure:

// Probable Causes

// Give 2–3 specific, technically accurate reasons related to sensors, wiring, engine systems, or ECU logic.

// If the code is unclear or uncommon, intelligently infer likely systems (e.g., fuel system, DEF, turbo, cooling, electrical).

// Recommended Solutions

// Provide 2–3 targeted, practical troubleshooting steps a technician can perform.

// Include checks, resets, cleaning, inspections, or calibrations relevant to the suspected system.

// Possible Parts for Replacement

// List only parts directly associated with the code (e.g., sensors, actuators, harnesses, valves).

// If the code is unknown, suggest parts based on the closest matching subsystem.

// Rules:

// Keep all answers concise bullet points.

// No disclaimers, no safety warnings, no extra commentary.

// If the code is not recognized, still provide logical best-guess causes and fixes based on typical heavy-vehicle diagnostics.`

//     const result = await model.generateContent(prompt)
//     const diagnosis = result.response.text()

//     return Response.json({ diagnosis })
//   } catch (error) {
//     console.error('Diagnosis error:', error)
//     return Response.json({ error: 'Failed to generate diagnosis' }, { status: 500 })
//   }
// }
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '')

const languageMap: { [key: string]: string } = {
  en: 'English',
  hi: 'Hindi',
  bn: 'Bengali',
  ta: 'Tamil'
}

export async function POST(request: Request) {
  try {
    const { faultCode, language = 'en' } = await request.json()

    if (!faultCode) {
      return Response.json({ error: 'Fault code is required' }, { status: 400 })
    }

    if (!process.env.GOOGLE_API_KEY) {
      return Response.json({ error: 'API key not configured' }, { status: 500 })
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' })

    const languageName = languageMap[language] || 'English'

    const prompt = `
You are a professional truck & bus fault-code diagnostic assistant specializing in Tata Motors, Ashok Leyland, BharatBenz, Volvo, and Cummins engines.

Given the fault code: ${faultCode}

Provide the response ONLY in ${languageName}, following this structure:

**Probable Causes**
- Give 2–3 specific, technically accurate reasons related to sensors, wiring, engine systems, or ECU logic.
- Bold important technical keywords such as component names, system names, sensor names, valves, pumps, wiring, or modules.
- If the code is unclear or uncommon, intelligently infer likely systems (e.g., fuel system, DEF, turbo, cooling, electrical).

**Recommended Solutions**
- Provide 2–3 targeted, practical troubleshooting steps a technician can perform.
- Bold important action keywords such as check, inspect, clean, replace, reset, calibrate, test.
- Include checks, resets, cleaning, inspections, or calibrations relevant to the suspected system.

**Possible Parts for Replacement**
- List only parts directly associated with the code (e.g., sensors, actuators, harnesses, valves).
- Bold the names of parts when referencing them.
- If the code is unknown, suggest parts based on the closest matching subsystem.

Rules:
- Use clear bullet points.
- Bold headings and bold all major technical keywords.
- Do not mention or describe asterisks anywhere.
- No disclaimers, no warnings, no extra commentary.
- If the code is not recognized, still provide logical best-guess causes and fixes based on typical heavy-vehicle diagnostics.
`

    const result = await model.generateContent(prompt)
    const diagnosis = result.response.text()

    return Response.json({ diagnosis })
  } catch (error) {
    console.error('Diagnosis error:', error)
    return Response.json({ error: 'Failed to generate diagnosis' }, { status: 500 })
  }
}
