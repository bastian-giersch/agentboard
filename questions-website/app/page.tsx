'use client'

import { useState, useEffect } from 'react'
import { questions, categories, type Question } from '@/lib/questions'

type Answer = {
  questionId: number
  answer: string | number
  note: string
}

const STORAGE_KEY_BASTI = 'agentboard-answers-basti'
const STORAGE_KEY_YANNICK = 'agentboard-answers-yannick'

export default function Home() {
  const [person, setPerson] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, Answer>>({})
  const [showSummary, setShowSummary] = useState(false)
  const [copied, setCopied] = useState(false)
  const [currentNote, setCurrentNote] = useState('')
  const [mounted, setMounted] = useState(false)

  const preselectedPerson = process.env.NEXT_PUBLIC_PERSON

  useEffect(() => {
    setMounted(true)
    if (preselectedPerson) {
      setPerson(preselectedPerson)
    }
  }, [preselectedPerson])

  useEffect(() => {
    if (person && mounted) {
      const key = person === 'basti' ? STORAGE_KEY_BASTI : STORAGE_KEY_YANNICK
      const stored = localStorage.getItem(key)
      if (stored) {
        try {
          setAnswers(JSON.parse(stored))
        } catch (e) {
          console.error('Failed to parse stored answers')
        }
      }
    }
  }, [person, mounted])

  useEffect(() => {
    if (person && mounted) {
      const key = person === 'basti' ? STORAGE_KEY_BASTI : STORAGE_KEY_YANNICK
      localStorage.setItem(key, JSON.stringify(answers))
    }
  }, [answers, person, mounted])

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100
  const answeredCount = Object.keys(answers).length

  useEffect(() => {
    if (currentQuestion) {
      const ca = answers[currentQuestion.id]
      setCurrentNote(ca?.note || '')
    }
  }, [currentIndex, answers])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-100">
        <div className="text-2xl">Laden...</div>
      </div>
    )
  }

  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-100">
        <div className="text-center space-y-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            AgentBoard Questions
          </h1>
          <p className="text-gray-400 text-lg">Wer bist du?</p>
          <div className="flex gap-6 justify-center">
            <button
              onClick={() => setPerson('basti')}
              className="px-12 py-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-2xl font-semibold hover:from-blue-500 hover:to-blue-600 transition-all transform hover:scale-105"
            >
              Basti
            </button>
            <button
              onClick={() => setPerson('yannick')}
              className="px-12 py-6 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl text-2xl font-semibold hover:from-purple-500 hover:to-purple-600 transition-all transform hover:scale-105"
            >
              Yannick
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentQuestion) {
    return <div className="min-h-screen bg-gray-950 text-gray-100 p-8">Error loading question</div>
  }

  const setAnswer = (value: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        answer: value,
        note: currentNote,
      },
    }))
  }

  const setNote = (note: string) => {
    setCurrentNote(note)
    setAnswers(prev => {
      const existing = prev[currentQuestion.id]
      return {
        ...prev,
        [currentQuestion.id]: {
          questionId: currentQuestion.id,
          answer: existing?.answer ?? '',
          note,
        },
      }
    })
  }

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const renderQuestionInput = (q: Question) => {
    const currentAnswer = answers[q.id]?.answer

    if (q.type === 'yesno') {
      return (
        <div className="flex gap-4 justify-center flex-wrap">
          {['Ja', 'Nein', 'Vielleicht'].map(opt => (
            <button
              key={opt}
              onClick={() => setAnswer(opt)}
              className={`px-8 py-4 rounded-xl text-lg font-medium transition-all ${
                currentAnswer === opt
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    }

    if (q.type === 'scale') {
      return (
        <div className="flex gap-2 justify-center flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <button
              key={num}
              onClick={() => setAnswer(num)}
              className={`w-12 h-12 rounded-lg text-lg font-medium transition-all ${
                currentAnswer === num
                  ? 'bg-blue-600 text-white scale-110'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      )
    }

    if (q.type === 'multiple' && q.options) {
      return (
        <div className="flex flex-col gap-3 max-w-lg mx-auto">
          {q.options.map(opt => (
            <button
              key={opt}
              onClick={() => setAnswer(opt)}
              className={`px-6 py-4 rounded-xl text-left transition-all ${
                currentAnswer === opt
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    }

    if (q.type === 'text') {
      return (
        <textarea
          value={(currentAnswer as string) || ''}
          onChange={e => setAnswer(e.target.value)}
          placeholder="Deine Antwort..."
          className="w-full max-w-lg mx-auto bg-gray-800 rounded-xl p-4 text-white placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:outline-none min-h-[120px]"
        />
      )
    }

    return null
  }

  const generateSummary = () => {
    let summary = `# AgentBoard - ${person === 'basti' ? 'Basti' : 'Yannick'} Antworten\n\n`
    summary += `*Generiert am ${new Date().toLocaleDateString('de-DE')}*\n\n---\n\n`

    categories.forEach(category => {
      const categoryQuestions = questions.filter(q => q.category === category)
      summary += `## ${category}\n\n`

      categoryQuestions.forEach(q => {
        const answer = answers[q.id]
        if (answer) {
          summary += `**${q.id}. ${q.question}**\n`
          summary += `> ${answer.answer || '_Nicht beantwortet_'}\n`
          if (answer.note?.trim()) {
            summary += `> \n`
            summary += `> **Notiz:** ${answer.note}\n`
          }
          summary += `\n`
        }
      })
    })

    return summary
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(generateSummary())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const resetAnswers = () => {
    if (confirm('Alle Antworten wirklich löschen?')) {
      setAnswers({})
      setCurrentIndex(0)
      setShowSummary(false)
    }
  }

  if (showSummary) {
    return (
      <div className="min-h-screen p-8 bg-gray-950 text-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">
              Zusammenfassung - {person === 'basti' ? 'Basti' : 'Yannick'}
            </h1>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSummary(false)}
                className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 flex items-center gap-2"
              >
                ← Zurück
              </button>
              <button
                onClick={resetAnswers}
                className="px-4 py-2 bg-red-900/50 rounded-lg hover:bg-red-800/50 flex items-center gap-2 text-red-300"
              >
                ↺ Reset
              </button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">
                {Object.keys(answers).length} von {questions.length} Fragen beantwortet
              </span>
              <button
                onClick={copyToClipboard}
                className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-500 flex items-center gap-2 font-medium"
              >
                {copied ? '✓ Kopiert!' : '📋 Kopieren'}
              </button>
            </div>

            <pre className="whitespace-pre-wrap text-sm text-gray-300 font-mono bg-gray-950 p-6 rounded-xl overflow-auto max-h-[60vh]">
              {generateSummary()}
            </pre>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8 bg-gray-950 text-gray-100">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">
              {person === 'basti' ? 'Basti' : 'Yannick'}
            </h1>
            <p className="text-gray-400">
              {answeredCount} / {questions.length} beantwortet
            </p>
          </div>
          <button
            onClick={() => setShowSummary(true)}
            className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-500"
          >
            Zusammenfassung
          </button>
        </div>

        {/* Progress */}
        <div className="h-2 bg-gray-800 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-gray-900 rounded-3xl p-8 mb-6">
          <div className="text-sm text-blue-400 font-medium mb-2">
            {currentQuestion.category}
          </div>
          <div className="text-gray-500 text-sm mb-4">
            Frage {currentIndex + 1} von {questions.length}
          </div>
          <h2 className="text-2xl font-semibold mb-8 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {renderQuestionInput(currentQuestion)}

          {/* Note Field */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <label className="text-sm text-gray-400 block mb-2">
              Optionale Notiz / Ergänzung
            </label>
            <input
              type="text"
              value={currentNote}
              onChange={e => setNote(e.target.value)}
              placeholder="z.B. Grund für die Entscheidung..."
              className="w-full bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="px-6 py-3 bg-gray-800 rounded-xl hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
          >
            ← Zurück
          </button>

          <div className="flex gap-2 flex-wrap justify-center max-w-md">
            {questions.slice(0, 20).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentIndex
                    ? 'bg-blue-500 w-4'
                    : answers[questions[i].id]
                    ? 'bg-green-500'
                    : 'bg-gray-700'
                }`}
              />
            ))}
            {questions.length > 20 && <span className="text-gray-500">...</span>}
          </div>

          {currentIndex === questions.length - 1 ? (
            <button
              onClick={() => setShowSummary(true)}
              className="px-6 py-3 bg-green-600 rounded-xl hover:bg-green-500 flex items-center gap-2"
            >
              Fertig ✓
            </button>
          ) : (
            <button
              onClick={goNext}
              className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-500 flex items-center gap-2"
            >
              Weiter →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
