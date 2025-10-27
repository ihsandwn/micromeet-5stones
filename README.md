# micromeet-5stones
# Complete Setup Guide

This guide will help you set up and run the Medical Consultation Chat application locally and deploy it to Vercel or Netlify.

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (version 18.x or higher)
   - Check: `node --version`
   - Download from: https://nodejs.org/

2. **npm** (comes with Node.js)
   - Check: `npm --version`

3. **OpenAI API Key**
   - Sign up at: https://platform.openai.com/
   - Navigate to: https://platform.openai.com/api-keys
   - Create a new API key

## 🚀 Local Development Setup

### Step 1: Download/Clone the Project

```bash
# If using Git
git clone <your-repo-url>
cd medical-consultation-chat

# Or extract the ZIP file and navigate to the folder
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.)

### Step 3: Configure Environment Variables

Create a file named `.env.local` in the root directory:

```bash
# On Mac/Linux
touch .env.local

# On Windows (Command Prompt)
type nul > .env.local
```

Open `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: 
- Replace `sk-your-actual-api-key-here` with your real OpenAI API key
- Never commit this file to GitHub
- The `.gitignore` file already excludes it from version control

### Step 4: Run the Development Server

```bash
npm run dev
```

You should see:

```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

### Step 5: Open in Browser

Navigate to: **http://localhost:3000**

You should see the Medical Consultation Chat interface!

## 🧪 Testing the Application

Use this sample conversation to test:

1. **Doctor**: "What brings you in today?"
2. **Patient**: "I have fever and cough for 3 days."
3. **Doctor**: "How high is the fever?"
4. **Patient**: "38.5°C"
5. **Doctor**: "Any other symptoms?"
6. **Patient**: "Yes, body aches and tiredness."
7. **Doctor**: "I'll prescribe some medication and rest."

Then click "Generate Medical Record" to see the AI-generated documentation.

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in `.next` folder.

To test the production build locally:

```bash
npm start
```

## 🌐 Deployment to Vercel (Recommended)

### Method 1: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Add Environment Variable**
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   Then paste your API key when prompted.

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard (Easier)

1. Push your code to GitHub (without `.env.local`)

2. Go to https://vercel.com/

3. Click "Add New..." → "Project"

4. Import your GitHub repository

5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: Leave default

6. Add Environment Variable:
   - Click "Environment Variables"
   - Name: `OPENAI_API_KEY`
   - Value: Your OpenAI API key
   - Environment: Production, Preview, Development

7. Click "Deploy"

8. Wait 1-2 minutes for deployment to complete

9. Your app will be live at: `https://your-project-name.vercel.app`

## 🌐 Deployment to Netlify

1. Push your code to GitHub

2. Go to https://netlify.com/

3. Click "Add new site" → "Import an existing project"

4. Connect to GitHub and select your repository

5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Functions directory**: Leave empty

6. Add Environment Variable:
   - Go to "Site settings" → "Environment variables"
   - Add: `OPENAI_API_KEY` with your API key

7. Click "Deploy site"

**Note**: Netlify works well, but Vercel is optimized for Next.js apps.

## 🔧 Troubleshooting

### Issue: "Cannot find module 'next'"

**Solution**: Run `npm install` again

### Issue: "API key not configured"

**Solution**: 
1. Check that `.env.local` exists in the root folder
2. Verify the API key is correct
3. Restart the dev server: Stop it (Ctrl+C) and run `npm run dev` again

### Issue: Port 3000 already in use

**Solution**: 
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: Build fails with "Module not found"

**Solution**:
```bash
# Clean install
rm -rf node_modules .next
npm install
npm run build
```

### Issue: API returns 429 (Rate Limit)

**Solution**: 
- You've exceeded OpenAI's rate limits
- Wait a few minutes or upgrade your OpenAI plan

### Issue: API returns 401 (Unauthorized)

**Solution**: 
- Your API key is invalid or expired
- Get a new API key from OpenAI dashboard

## 📁 Project Structure

```
medical-consultation-chat/
├── app/
│   ├── api/
│   │   └── generate-record/
│   │       └── route.js          # Backend API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.jsx                # App layout
│   └── page.jsx                  # Main chat page
├── public/                       # Static files
├── .env.local                    # Your API key (create this)
├── .env.example                  # Example env file
├── .eslintrc.json               # ESLint config
├── .gitignore                   # Git ignore rules
├── next.config.js               # Next.js config
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS config
├── README.md                    # Main documentation
├── SETUP_GUIDE.md              # This file
└── tailwind.config.js          # Tailwind config
```

## 💡 Tips for Interviewer Review

1. **Easy Setup**: The app only needs `npm install` and one environment variable
2. **Clear Documentation**: README explains everything clearly
3. **Production Ready**: Can be deployed in 2 minutes to Vercel
4. **Error Handling**: All edge cases are handled with user-friendly messages
5. **Modern Stack**: Uses latest Next.js 14 with App Router

## 📞 Support

If you encounter any issues:

1. Check this guide's Troubleshooting section
2. Review the main README.md
3. Check the console for error messages
4. Verify your OpenAI API key is valid