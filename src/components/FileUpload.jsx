import { useRef, useState } from 'react'
import { Upload, File, X, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

function FileUpload({ title, subtitle, file, onFileSelect, disabled }) {
  const fileInputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (disabled) return

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (file.type === 'application/pdf') {
      onFileSelect(file)
    } else {
      alert('Please upload a PDF file')
    }
  }

  const handleRemove = () => {
    onFileSelect(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{subtitle}</p>

      {!file ? (
        <div
          className={`upload-area ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium mb-2">
            Drag and drop your PDF here
          </p>
          <p className="text-sm text-gray-500 mb-4">or</p>
          <button
            type="button"
            className="btn-secondary text-sm"
            disabled={disabled}
          >
            Browse Files
          </button>
          <p className="text-xs text-gray-400 mt-4">PDF files only, max 50MB</p>
          <input
            ref={fileInputRef}
            type="file"
            className="input-file"
            accept=".pdf"
            onChange={handleChange}
            disabled={disabled}
          />
        </div>
      ) : (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div className="bg-blue-600 p-2 rounded-lg">
                <File className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800 break-all">{file.name}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <button
                onClick={handleRemove}
                className="text-red-600 hover:text-red-700 p-1 hover:bg-red-100 rounded"
                disabled={disabled}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default FileUpload
