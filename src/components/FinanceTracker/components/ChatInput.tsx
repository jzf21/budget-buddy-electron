import React from 'react'

type Props = {}

const ChatInput = (props: Props) => {
  return (
    <div>
        <input
        type="text"
        placeholder="Description"
        className="w-full p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
      />
      
    </div>
  )
}

export default ChatInput