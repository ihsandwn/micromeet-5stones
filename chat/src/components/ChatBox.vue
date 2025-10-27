<template>
  <div class="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
    <div class="h-72 overflow-y-auto mb-4 border rounded-lg p-4 bg-gray-50">
      <div v-for="(msg, idx) in messages" :key="idx" class="mb-2">
        <strong :class="msg.role === 'doctor' ? 'text-indigo-600' : 'text-green-600'">
          [{{ msg.role === 'doctor' ? 'Doctor' : 'Patient' }}]:
        </strong>
        <span>{{ msg.text }}</span>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 mb-4">
      <input v-model="doctorInput" @keyup.enter="send('doctor')" placeholder="Doctor message..."
             class="border p-2 rounded" />
      <button @click="send('doctor')" class="bg-indigo-500 text-white rounded hover:bg-indigo-600">Send</button>
      <input v-model="patientInput" @keyup.enter="send('patient')" placeholder="Patient message..."
             class="border p-2 rounded" />
      <button @click="send('patient')" class="bg-green-500 text-white rounded hover:bg-green-600">Send</button>
    </div>

    <div class="text-center">
      <button @click="generateRecord" :disabled="loading"
              class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
        {{ loading ? 'Generating...' : 'Generate Medical Record' }}
      </button>
    </div>

    <div v-if="record" class="mt-6 border-t pt-4 text-left">
      <h2 class="text-xl font-semibold mb-2 text-blue-700">Medical Record</h2>
      <pre class="whitespace-pre-wrap bg-gray-100 p-3 rounded">{{ record }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const messages = ref([])
const doctorInput = ref('')
const patientInput = ref('')
const record = ref('')
const loading = ref(false)

function send(role) {
  const text = role === 'doctor' ? doctorInput.value.trim() : patientInput.value.trim()
  if (!text) return
  messages.value.push({ role, text })
  if (role === 'doctor') doctorInput.value = ''
  else patientInput.value = ''
}

async function generateRecord() {
  loading.value = true
  record.value = ''
  try {
    const res = await fetch('/api/generate-medical-record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages.value })
    })
    const data = await res.json()
    console.log(data)
    record.value = data.record || 'No record generated.'
  } catch (err) {
    record.value = 'Error: ' + err.message
  } finally {
    loading.value = false
  }
}
</script>
