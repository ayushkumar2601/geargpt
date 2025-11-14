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

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const languageName = languageMap[language] || 'English'

    const prompt = `You are a truck & bus fault-code diagnostic assistant for Tata Motors, Ashok Leyland, BharatBenz, Volvo, and Cummins engines.

Given the fault code: ${faultCode}

Provide ONLY in ${languageName}:
1. Probable causes (2-3 bullet points)
2. Recommended solutions (2-3 bullet points)
3. Parts that may need replacement (list specific parts if applicable)

Format as clear bullet points. Do NOT add disclaimers or warnings.`

    const result = await model.generateContent(prompt)
    const diagnosis = result.response.text()

    return Response.json({ diagnosis })
  } catch (error) {
    console.error('Diagnosis error:', error)
    return Response.json({ error: 'Failed to generate diagnosis' }, { status: 500 })
  }
}
