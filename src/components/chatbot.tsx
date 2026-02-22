"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, CornerDownLeft, Loader, MessageSquare, Mic, Paperclip, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { getChatbotResponse } from "@/app/actions";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm the Purple Gate AI assistant. How can I help you with the admissions process today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    startTransition(async () => {
      const result = await getChatbotResponse({ message: input });
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: result.response || result.error || "An unexpected error occurred.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed bottom-24 right-4 z-50 w-full max-w-sm"
          >
            <div className="flex h-[600px] flex-col rounded-lg border bg-card text-card-foreground shadow-soft-purple">
              <header className="flex items-center justify-between rounded-t-lg bg-primary px-4 py-3 text-primary-foreground">
                <div className="flex items-center gap-3">
                  <Bot className="h-6 w-6" />
                  <h3 className="font-headline text-lg">Admissions Assistant</h3>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/80" onClick={toggleChat}>
                  <X className="h-5 w-5" />
                </Button>
              </header>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex items-start gap-3",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {message.role === "assistant" && (
                        <Avatar className="h-8 w-8 border-2 border-primary">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {message.content}
                      </div>
                      {message.role === "user" && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  {isPending && (
                     <div className="flex items-start gap-3 justify-start">
                        <Avatar className="h-8 w-8 border-2 border-primary">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-muted text-muted-foreground rounded-lg px-3 py-2 text-sm flex items-center gap-2">
                            <Loader className="h-4 w-4 animate-spin"/>
                            <span>Thinking...</span>
                        </div>
                     </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <footer className="border-t p-4">
                <form onSubmit={handleSubmit} className="relative">
                  <Textarea
                    placeholder="Ask about deadlines, documents, or anything else..."
                    className="pr-20"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />
                  <div className="absolute bottom-2 right-2 flex items-center gap-1">
                    <Button type="submit" size="icon" className="h-8 w-8" disabled={isPending || !input.trim()}>
                      <CornerDownLeft className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </footer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          onClick={toggleChat}
          className="fixed bottom-4 right-4 z-50 h-16 w-16 rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90"
          aria-label="Toggle Chat"
        >
          <AnimatePresence>
            {isOpen ? <X key="close" className="h-8 w-8" /> : <MessageSquare key="open" className="h-8 w-8" />}
          </AnimatePresence>
        </Button>
      </motion.div>
    </>
  );
}
