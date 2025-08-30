"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Phone, X, Send, User, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FloatingAssistants() {
  const [showWhatsApp, setShowWhatsApp] = useState(false)
  const [showCall, setShowCall] = useState(false)
  const [message, setMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    { type: "bot", text: "👋 Olá! Sou o assistente virtual da IYFJ. Como posso ajudar você hoje?" },
  ])

  const quickReplies = [
    "Solicitar orçamento",
    "Informações sobre serviços",
    "Rastrear encomenda",
    "Falar com especialista",
  ]

  const handleWhatsAppSend = () => {
    if (message.trim()) {
      setChatMessages([...chatMessages, { type: "user", text: message }])
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "Obrigado pela sua mensagem! Vou te conectar com um de nossos especialistas via WhatsApp.",
          },
        ])
      }, 1000)

      setTimeout(() => {
        const whatsappUrl = `https://wa.me/+258879666340?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, "_blank")
      }, 2000)

      setMessage("")
    }
  }

  const handleQuickReply = (reply: string) => {
    setMessage(reply)
    handleWhatsAppSend()
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-4">
      {/* WhatsApp Chat Widget */}
      <AnimatePresence>
        {showWhatsApp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-corporate w-96 border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-accent p-4 text-corporate-gold">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-corporate-blue/20 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-corporate-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-corporate-gold">Assistente IYFJ</h3>
                    <div className="flex items-center space-x-1 text-corporate-gold/80">
                      <div className="w-2 h-2 bg-corporate-gold rounded-full animate-pulse" />
                      <span className="text-sm">Online</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowWhatsApp(false)}
                  className="text-corporate-gold hover:bg-corporate-blue/20 rounded-full"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-corporate-gray-light">
              {chatMessages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-2xl ${
                      msg.type === "user"
                        ? "bg-corporate-blue text-corporate-gold rounded-br-md"
                        : "bg-white text-corporate-navy rounded-bl-md shadow-subtle"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <div className="flex items-center justify-end mt-1 space-x-1">
                      <Clock className="w-3 h-3 opacity-50" />
                      <span className="text-xs opacity-50">
                        {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                      {msg.type === "user" && <CheckCircle className="w-3 h-3 text-corporate-gold" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Replies */}
            <div className="p-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-2 mb-4">
                {quickReplies.map((reply, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickReply(reply)}
                    className="p-2 text-sm bg-corporate-gray-light hover:bg-corporate-gray rounded-xl transition-colors text-corporate-gold"
                  >
                    {reply}
                  </motion.button>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleWhatsAppSend()}
                  placeholder="Digite sua mensagem..."
                  className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-corporate-blue text-corporate-navy text-sm"
                />
                <Button
                  onClick={handleWhatsAppSend}
                  className="bg-corporate-blue hover:bg-corporate-blue-dark text-corporate-gold rounded-xl px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call Widget */}
      <AnimatePresence>
        {showCall && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-corporate w-80 border border-gray-200 overflow-hidden"
          >
            <div className="bg-gradient-hero p-6 text-corporate-gold text-center">
              <div className="w-16 h-16 bg-corporate-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-corporate-gold" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-corporate-gold">Ligar Agora</h3>
              <p className="text-corporate-gold/80">Atendimento especializado 24/7</p>
            </div>

            <div className="p-6">
              <div className="text-center mb-6">
                <p className="text-corporate-navy mb-4">
                  Fale diretamente com nossos especialistas em comércio internacional
                </p>
                <div className="text-2xl font-bold text-corporate-blue mb-2">+258 85 600 0400</div>
                <p className="text-sm text-corporate-gray">Custo de ligação local</p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => window.open("tel:+258856000400", "_self")}
                  className="w-full bg-corporate-blue hover:bg-corporate-blue-dark text-corporate-gold rounded-xl py-3"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Ligar Agora
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setShowCall(false)}
                  className="w-full border-gray-300 text-corporate-navy rounded-xl py-3"
                >
                  Fechar
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons */}
      <div className="flex flex-col space-y-3">
        <motion.button
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowWhatsApp(!showWhatsApp)}
          className="relative w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center shadow-corporate hover:shadow-gold transition-all duration-300"
        >
          <MessageCircle className="w-8 h-8 text-corporate-gold" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-corporate-gold rounded-full flex items-center justify-center"
          >
            <span className="text-corporate-navy text-xs font-bold">1</span>
          </motion.div>
        </motion.button>

        <motion.button
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowCall(!showCall)}
          className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center shadow-corporate hover:shadow-gold transition-all duration-300"
        >
          <Phone className="w-8 h-8 text-corporate-gold" />
        </motion.button>
      </div>
    </div>
  )
}