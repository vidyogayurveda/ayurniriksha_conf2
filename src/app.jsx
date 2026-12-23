/**
 * Ayur Niriksha - Main Application Shell
 * Multilingual NLP Healthcare Platform
 */

import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './index.css'

const App = () => {
  const [userLanguage, setUserLanguage] = useState('en')
  const [systemLanguage, setSystemLanguage] = useState('en')

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'te', name: 'Telugu' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ta', name: 'Tamil' },
    { code: 'kn', name: 'Kannada' },
    { code: 'ml', name: 'Malayalam' },
  ]

  const switchLanguage = (code) => {
    setUserLanguage(code)
    setSystemLanguage(code)
  }

  return (
    <BrowserRouter>
      <div className="app-root min-h-screen bg-gray-50 font-sans relative">
        {/* Language selector overlay / panel */}
        <div className="bg-white border-b px-4 py-2 flex justify-between items-center shadow-sm">
          <div className="font-bold text-primary text-lg flex items-center gap-2">
            <span>🌿 Ayur Niriksha</span>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={userLanguage}
              onChange={(e) => switchLanguage(e.target.value)}
              className="border rounded px-2 py-1 text-sm bg-white"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Floating AI Assistant Trigger */}
        <div className="fixed bottom-6 right-6 z-50">
          <Link
            to="/ai-conversation"
            className="bg-primary hover:bg-blue-700 text-white font-medium px-4 py-3 rounded-full shadow-lg flex items-center gap-2 transition transform hover:scale-105"
          >
            💬 Start AI Conversation
          </Link>
        </div>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ai-conversation" element={<NLPConversation />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/patient/:patientId" element={<PatientProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

const HomePage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Ayur Niriksha Healthcare Platform
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Multilingual AI-assisted healthcare platform with patient management, NLP conversations, and Google Gemma integration.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-primary mb-2">🏥 Admin Dashboard</h3>
          <p className="text-gray-600 mb-4">Manage registered patients, system health, and activity logs.</p>
          <Link to="/admin" className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-sm">
            Open Admin Panel
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-primary mb-2">💬 Multilingual NLP</h3>
          <p className="text-gray-600 mb-4">Chat with the context-aware AI assistant in English, Telugu, Hindi, and more.</p>
          <Link to="/ai-conversation" className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-sm">
            Start Chat
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-primary mb-2">👤 Patient Profile</h3>
          <p className="text-gray-600 mb-4">Inspect comprehensive patient-wise records across 10 detailed tabs.</p>
          <Link to="/patient/PAT-1001" className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-sm">
            View Sample Patient
          </Link>
        </div>
      </div>
    </div>
  )
}

const NLPConversation = () => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Hello! I am Ayur Niriksha AI assistant powered by Google Gemma. How can I assist you today?' }
  ])
  const [input, setInput] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const userMsg = { id: Date.now(), role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'I understand your query. As an AI healthcare assistant, I recommend consulting a qualified practitioner for personalized advice.'
      }])
    }, 800)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Multilingual NLP AI Conversation</h2>
        <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
      </div>

      <div className="bg-white rounded-xl shadow border h-[500px] flex flex-col">
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map(m => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${m.role === 'user' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800'}`}>
                <strong>{m.role === 'user' ? 'You' : 'AI'}:</strong> {m.content}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700">
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

const AdminDashboardPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Dashboard & Patient Management</h2>
        <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow border text-center">
          <div className="text-3xl font-extrabold text-primary">1,240</div>
          <div className="text-gray-500 text-sm mt-1">Total Patients</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border text-center">
          <div className="text-3xl font-extrabold text-green-600">85</div>
          <div className="text-gray-500 text-sm mt-1">New This Month</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border text-center">
          <div className="text-3xl font-extrabold text-blue-600">320</div>
          <div className="text-gray-500 text-sm mt-1">Total Consultations</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border text-center">
          <div className="text-3xl font-extrabold text-purple-600">99.8%</div>
          <div className="text-gray-500 text-sm mt-1">System Health (Gemma AI)</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow border p-6">
        <h3 className="text-lg font-bold mb-4">Quick Patient Directory</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-2">Patient ID</th>
              <th className="py-2">Name</th>
              <th className="py-2">Registration Date</th>
              <th className="py-2">Status</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3 font-medium">PAT-1001</td>
              <td className="py-3">Rajesh Kumar</td>
              <td className="py-3">2026-01-10</td>
              <td className="py-3"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Active</span></td>
              <td className="py-3">
                <Link to="/patient/PAT-1001" className="text-primary hover:underline text-sm font-medium">View 10-Tab Profile</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

const PatientProfile = () => {
  const [activeTab, setActiveTab] = useState(1)

  const tabs = [
    "1. Overview",
    "2. Medical Info",
    "3. Disease Info",
    "4. Symptoms",
    "5. Medical Reports",
    "6. Consultations",
    "7. NLP History",
    "8. Gemma Activity",
    "9. Audit Logs",
    "10. Privacy"
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Patient Profile: PAT-1001 (Rajesh Kumar)</h2>
        <Link to="/admin" className="text-primary hover:underline text-sm">← Back to Admin</Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
        {tabs.map((t, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx + 1)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${activeTab === idx + 1 ? 'bg-primary text-white shadow' : 'bg-white text-gray-700 border hover:bg-gray-50'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow border p-6 min-h-[300px]">
        {activeTab === 1 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 1 – Patient Overview</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><strong>Patient ID:</strong> PAT-1001</div>
              <div><strong>Name:</strong> Rajesh Kumar</div>
              <div><strong>Registration Date:</strong> 2026-01-10</div>
              <div><strong>Account Status:</strong> Active</div>
              <div><strong>Verification Status:</strong> Verified</div>
            </div>
          </div>
        )}
        {activeTab === 2 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 2 – Medical Information</h3>
            <p className="text-sm text-gray-700">Medical history, existing conditions (Hypertension), allergies, and patient-provided details.</p>
          </div>
        )}
        {activeTab === 3 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 3 – Disease Information</h3>
            <p className="text-sm text-gray-700">Selected diseases, associated conditions, disease search history, risk assessment results.</p>
          </div>
        )}
        {activeTab === 4 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 4 – Symptoms and Health Assessment</h3>
            <p className="text-sm text-gray-700">Recorded symptoms, assessment history, previous assessment results.</p>
          </div>
        )}
        {activeTab === 5 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 5 – Medical Reports</h3>
            <p className="text-sm text-gray-700">Uploaded reports, categories, upload dates, processing status, and authorized AI report explanations.</p>
          </div>
        )}
        {activeTab === 6 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 6 – Doctor Consultations</h3>
            <p className="text-sm text-gray-700">Consultation history, doctor details, dates, status, prescriptions, and recommendations.</p>
          </div>
        )}
        {activeTab === 7 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 7 – NLP Conversation History</h3>
            <p className="text-sm text-gray-700">Conversation history, date/time, language used, page context, user questions, and AI responses.</p>
          </div>
        )}
        {activeTab === 8 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 8 – AI and Google Gemma Activity</h3>
            <p className="text-sm text-gray-700">Google Gemma model used, request history, token usage, response generation status.</p>
          </div>
        )}
        {activeTab === 9 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 9 – Patient Activity and Audit Logs</h3>
            <p className="text-sm text-gray-700">Login activity, profile updates, report uploads, AI interactions, important account changes.</p>
          </div>
        )}
        {activeTab === 10 && (
          <div>
            <h3 className="text-lg font-bold mb-4">Page 10 – Privacy and Permissions</h3>
            <p className="text-sm text-gray-700">Patient consent records, data-sharing permissions, authorized access history, privacy settings.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App