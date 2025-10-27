import express from 'express'
import OpenAI from 'openai'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(cors())
app.use(bodyParser.json())

app.get("/", (req, res) => {
  res.send("API is running on Vercel 🚀");
});

app.post('/api/generate-medical-record', async (req, res) => {
  try {
    const { messages } = req.body
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

    const conversationText = messages
      .map(m => `${m.role === 'doctor' ? 'Doctor' : 'Patient'}: ${m.text}`)
      .join('\n')

    const prompt = `
You are a medical assistant. From this doctor-patient conversation, create a concise medical record.

Conversation:
${conversationText}

Return the result in this structure:
Chief Complaint:
Symptoms:
Assessment:
Plan:
`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a clinical summarizer.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 300,
      temperature: 0.4,
    })

    res.json({ record: completion.choices[0].message.content.trim() })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(3001, () => console.log('✅ API server running on http://localhost:3001'))
