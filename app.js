import React, { useState } from 'react';
import { Send, FileText, AlertCircle, Loader2 } from 'lucide-react';

const MedicalChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [doctorInput, setDoctorInput] = useState('');
  const [patientInput, setPatientInput] = useState('');
  const [medicalRecord, setMedicalRecord] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleSendMessage = (speaker, content) => {
    if (!content.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      speaker,
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, newMsg]);
    
    if (speaker === 'Doctor') {
      setDoctorInput('');
    } else {
      setPatientInput('');
    }
    
    setError(null);
  };

  const buildConversationHistory = () => {
    return messages
      .map(msg => `${msg.speaker}: ${msg.content}`)
      .join('\n');
  };

  const generateMedicalRecord = async () => {
    if (messages.length === 0) {
      setError('Please add some conversation messages first');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const conversationText = buildConversationHistory();
      
      const prompt = `Based on the following doctor-patient conversation, generate a structured medical record.

Conversation:
${conversationText}

Please provide a medical record in the following format:

CHIEF COMPLAINT:
[Main reason for visit]

SYMPTOMS:
[List of symptoms mentioned]

ASSESSMENT:
[Clinical assessment/diagnosis]

PLAN:
[Treatment plan and recommendations]

Keep it concise and professional.`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY || 'YOUR_API_KEY_HERE'}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a medical documentation assistant. Generate clear, structured medical records from doctor-patient conversations.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `API Error: ${response.status}`);
      }

      const data = await response.json();
      const recordText = data.choices[0].message.content;
      
      setMedicalRecord(recordText);
    } catch (err) {
      setError(err.message || 'Failed to generate medical record. Please check your API key.');
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyPress = (e, speaker, content) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(speaker, content);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-8 pt-6">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2">
            Medical Consultation Chat
          </h1>
          <p className="text-gray-600">Doctor-Patient Conversation & Record Generation</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Doctor Input */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="flex items-center gap-2 text-lg font-semibold text-blue-700 mb-3">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              Doctor
            </label>
            <textarea
              value={doctorInput}
              onChange={(e) => setDoctorInput(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, 'Doctor', doctorInput)}
              placeholder="Enter doctor's message..."
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:border-blue-400 focus:outline-none transition-colors resize-none"
              rows="3"
            />
            <button
              onClick={() => handleSendMessage('Doctor', doctorInput)}
              className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={18} />
              Send Message
            </button>
          </div>

          {/* Patient Input */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="flex items-center gap-2 text-lg font-semibold text-green-700 mb-3">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              Patient
            </label>
            <textarea
              value={patientInput}
              onChange={(e) => setPatientInput(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, 'Patient', patientInput)}
              placeholder="Enter patient's message..."
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:border-green-400 focus:outline-none transition-colors resize-none"
              rows="3"
            />
            <button
              onClick={() => handleSendMessage('Patient', patientInput)}
              className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={18} />
              Send Message
            </button>
          </div>
        </div>

        {/* Conversation History */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FileText size={24} />
            Conversation History
          </h2>
          
          {messages.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No messages yet. Start the conversation above.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 rounded-lg ${
                    msg.speaker === 'Doctor'
                      ? 'bg-blue-50 border-l-4 border-blue-500'
                      : 'bg-green-50 border-l-4 border-green-500'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`font-semibold ${
                      msg.speaker === 'Doctor' ? 'text-blue-700' : 'text-green-700'
                    }`}>
                      {msg.speaker}
                    </span>
                    <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  </div>
                  <p className="text-gray-700">{msg.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Generate Button */}
        <div className="text-center mb-6">
          <button
            onClick={generateMedicalRecord}
            disabled={isGenerating || messages.length === 0}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-3 mx-auto"
          >
            {isGenerating ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Generating Record...
              </>
            ) : (
              <>
                <FileText size={20} />
                Generate Medical Record
              </>
            )}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-red-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-800">Error</h3>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Medical Record Display */}
        {medicalRecord && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <FileText size={28} />
              Generated Medical Record
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-800 border border-gray-200">
              {medicalRecord}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalChatApp;