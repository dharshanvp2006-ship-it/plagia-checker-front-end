import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import Results from './components/Results'
import LoadingSpinner from './components/LoadingSpinner'
import { detectPlagiarism } from './services/api'
import './App.css'

function App() {
  const [originalFile, setOriginalFile] = useState(null)
  const [comparedFile, setComparedFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async () => {
    if (!originalFile || !comparedFile) {
      setError('Please upload both PDF files')
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await detectPlagiarism(originalFile, comparedFile)
      setResults(response)
    } catch (err) {
      setError(err.message || 'Failed to analyze documents. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setOriginalFile(null)
    setComparedFile(null)
    setResults(null)
    setError(null)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <AnimatePresence mode="wait">
          {!results ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Upload Your Documents
                </h2>
                <p className="text-gray-600 text-lg">
                  Upload two PDF files to compare and detect similarities
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <FileUpload
                  title="Original Document"
                  subtitle="Upload the reference document"
                  file={originalFile}
                  onFileSelect={setOriginalFile}
                  disabled={loading}
                />
                <FileUpload
                  title="Document to Check"
                  subtitle="Upload the document to compare"
                  file={comparedFile}
                  onFileSelect={setComparedFile}
                  disabled={loading}
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6 text-center"
                >
                  {error}
                </motion.div>
              )}

              <div className="flex justify-center">
                <button
                  onClick={handleAnalyze}
                  disabled={!originalFile || !comparedFile || loading}
                  className="btn-primary px-12 py-4 text-lg"
                >
                  {loading ? 'Analyzing...' : 'Analyze Documents'}
                </button>
              </div>

              {loading && <LoadingSpinner />}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Results results={results} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="text-sm">
            © 2024 PlagiaCheck. AI-Powered Plagiarism Detection System.
          </p>
          <p className="text-xs mt-2 text-gray-500">
            Built with React, Spring Boot, and advanced NLP algorithms
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
