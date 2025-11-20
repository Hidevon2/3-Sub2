"use client"

import Header from "@/components/header"
import { Search, Send, Star } from "lucide-react"
import { useState } from "react"

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messageInput, setMessageInput] = useState("")
  const [ratingStars, setRatingStars] = useState(0)
  const [showRatingSection, setShowRatingSection] = useState(false)

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Ian Mark 2 Buenaffer",
      rating: 4.8,
      reviews: 105,
      lastMessage: "Thanks for the help!",
      unread: false,
      messages: [
        { id: 1, sender: "Ian Mark 2 Buenaffer", text: "Hi, I'm interested in your services", timestamp: "10:30 AM" },
        { id: 2, sender: "You", text: "Great! I'd be happy to help.", timestamp: "10:35 AM" },
      ],
    },
    {
      id: 2,
      name: "Select Language Partner",
      rating: 4.5,
      reviews: 80,
      lastMessage: "When are you available?",
      unread: true,
      messages: [],
    },
    {
      id: 3,
      name: "Select Language Partner",
      rating: 4.6,
      reviews: 90,
      lastMessage: "Can you help me with...",
      unread: false,
      messages: [],
    },
    {
      id: 4,
      name: "Select Language Partner",
      rating: 4.7,
      reviews: 110,
      lastMessage: "Looking forward to it",
      unread: false,
      messages: [],
    },
  ])

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedConversation !== null) {
      const updatedConversations = conversations.map((conv) => {
        if (conv.id === selectedConversation) {
          return {
            ...conv,
            messages: [
              ...conv.messages,
              {
                id: conv.messages.length + 1,
                sender: "You",
                text: messageInput,
                timestamp: new Date().toLocaleTimeString(),
              },
            ],
          }
        }
        return conv
      })
      setConversations(updatedConversations)
      setMessageInput("")
    }
  }

  const handleSubmitRating = () => {
    if (ratingStars > 0) {
      console.log(`[v0] Rating submitted: ${ratingStars} stars`)
      setRatingStars(0)
      setShowRatingSection(false)
    }
  }

  const selectedConv = conversations.find((c) => c.id === selectedConversation)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Messages</h1>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="flex flex-col md:flex-row h-96 md:h-screen">
            {/* Conversations List */}
            <div className="md:w-1/3 border-r border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search a person"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-y-auto">
                <h3 className="px-4 py-3 font-semibold text-gray-900 text-sm">Conversations</h3>
                <div className="divide-y divide-gray-200">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition ${
                        selectedConversation === conv.id ? "bg-blue-50" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {conv.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 text-sm">{conv.name}</h4>
                          <p className="text-gray-600 text-xs truncate">{conv.lastMessage}</p>
                        </div>
                        {conv.unread && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="md:w-2/3 bg-gray-50 flex flex-col">
              {selectedConversation !== null ? (
                <>
                  {/* Chat Header */}
                  <div className="border-b border-gray-200 p-4 bg-white">
                    <h3 className="font-semibold text-gray-900">{selectedConv?.name}</h3>
                    <p className="text-sm text-gray-600">
                      {selectedConv?.rating} ({selectedConv?.reviews} reviews)
                    </p>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedConv?.messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-xs px-4 py-2 rounded-lg ${
                            msg.sender === "You"
                              ? "bg-blue-600 text-white"
                              : "bg-white text-gray-900 border border-gray-200"
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.sender === "You" ? "text-blue-100" : "text-gray-500"}`}>
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {showRatingSection && (
                    <div className="border-t border-gray-200 p-4 bg-white">
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-3">RATE SERVICE</h4>
                        <div className="flex gap-2 mb-4">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setRatingStars(star)}
                              className="transition-transform duration-300 hover:scale-125"
                            >
                              <Star
                                size={28}
                                className={`transition-all duration-300 ${
                                  star <= ratingStars ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={handleSubmitRating}
                          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                          Submit Rating
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Message Input */}
                  <div className="border-t border-gray-200 p-4 bg-white">
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Enter message..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        <Send size={18} />
                      </button>
                    </div>
                    <button
                      onClick={() => setShowRatingSection(!showRatingSection)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      {showRatingSection ? "Hide Rating" : "Rate Service"}
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-gray-500">Select a conversation to start messaging</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
