# 🩺 Micromeet AI Healthcare Chat App  
Doctor–Patient Chat with AI-Generated Medical Record  

---

## 🧭 Overview

This is a simple **full-stack web application** built for the **Micromeet AI Healthcare Technical Assessment**.  
It enables a **Doctor** and **Patient** to chat in real time and then uses **OpenAI GPT-4o-mini** to generate a structured **medical record** from their conversation.

Built with a clean separation between a **Vue 3 + Vite frontend** and a **Node.js + Express backend** for portability, security, and easy deployment to **Vercel or Netlify**.

---

## ⚙️ Tech Stack

| Layer | Technology | Description |
|-------|-------------|-------------|
| Frontend | Vue 3 + Vite | Lightweight reactive chat interface |
| Styling | Tailwind CSS | Clean, modern, mobile-responsive UI |
| Backend | Node.js + Express | REST API to handle OpenAI requests |
| AI Engine | OpenAI GPT-4o-mini | Generates structured medical record |
| Deployment | Vercel / Netlify / Local | Works seamlessly on any environment |

---

## 🪜 Setup Instructions

### 1️⃣ Prerequisites
Make sure you have installed:
- **Node.js ≥ 20.x**
- **npm ≥ 10.x**
- A valid **OpenAI API Key** → [Get one here](https://platform.openai.com/api-keys)

---

### 2️⃣ Clone the Project

bash
- git clone https://github.com/<yourusername>/micromeet-ai-chat.git
- cd micromeet-ai-chat

---

### 3️⃣ Install Dependencies
- npm install
- npm install express cors body-parser dotenv openai


This installs both frontend and backend dependencies.

### 4️⃣ Configure Environment Variables

Create a .env file in the project root:

- OPENAI_API_KEY=your_openai_api_key_here


🚫 Do not commit this file — .gitignore already excludes it.

### 5️⃣ Run Backend (API Server)
- node server.js

Expected output:

✅ API server running on http://localhost:3001

### 6️⃣ Run Frontend (Vue App)

Open a new terminal tab and run:

- npm run dev

Then visit → http://localhost:5173

You’ll see the Micromeet AI Healthcare chat interface.

### 💬 How It Works

- Doctor & Patient send messages alternately.

- Chat history is stored in Vue reactive state.

- Clicking “Generate Medical Record” sends all messages to the backend route:

- POST /api/generate-medical-record

- The backend calls the OpenAI API to generate a concise, structured record:

- Chief Complaint

- Symptoms

- Assessment

- Plan

The result is displayed instantly below the chat window.

### 🧠 Example Conversation

- Doctor: What brings you in today?
- Patient: I have fever and cough for 3 days.
- Doctor: How high is your fever?
- Patient: Around 38.5 °C
- Doctor: Any other symptoms?
- Patient: Body aches and tiredness.
- Doctor: I’ll prescribe medication and rest.

Generated Output:

- Chief Complaint: Fever and cough for 3 days
- Symptoms: Fever (38.5 °C), cough, body aches, tiredness
- Assessment: Likely viral infection
- Plan: Prescribe medication, rest, monitor temperature

### 🧪 Test API Directly
curl -X POST http://localhost:3001/api/generate-medical-record \
  -H "Content-Type: application/json" \
  -d "{\"messages\":[{\"role\":\"doctor\",\"text\":\"What brings you in today?\"},{\"role\":\"patient\",\"text\":\"I have fever for 3 days\"}]}"

### 🌐 Deployment (Vercel Recommended)
Using Vercel CLI
npm install -g vercel
vercel login
vercel

Add your API key:

vercel env add OPENAI_API_KEY

Then deploy to production:

vercel --prod

✅ Your app will be live at:
https://micromeet-5stones.vercel.app

### 🧰 Troubleshooting
Issue	Solution
generate-medical-record not found	Backend not running → start it with node server.js
Cannot find package 'cors'	Run npm install express cors body-parser dotenv openai
Tailwind not styling	Ensure @tailwind base; @tailwind components; @tailwind utilities; is imported in src/assets/main.css
401 Unauthorized or 429 Rate limit	Verify your OpenAI API Key in .env
Port 3001 in use	Edit server.js and change app.listen(3001) to another port, e.g. 3005

### 📁 Project Structure
micromeet-5stones/chatbot
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ChatBox.vue
│   ├── App.vue
│   └── main.js
├── server.js               # Express backend API
├── jsconfig.json
├── package.json
├── .env.example
├── postcss.config.js
|── vite.config.js
├── tailwind.config.js
└── README.md

### 🧾 License

MIT License © 2025
Developed by Ichsan Dwi Nugraha
for 5stones Technical Assessment

### 💬 Notes

All API keys are loaded from .env securely.

No keys are exposed on frontend requests.

Designed for simplicity, clarity and ease of deployment.
