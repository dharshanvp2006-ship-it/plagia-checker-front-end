import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

function LoadingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-12 text-center"
    >
      <div className="inline-flex flex-col items-center bg-white rounded-2xl shadow-lg p-8">
        <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Analyzing Documents
        </h3>
        <p className="text-gray-600">
          Comparing text and detecting similarities...
        </p>
        <div className="mt-6 w-64">
          <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default LoadingSpinner
