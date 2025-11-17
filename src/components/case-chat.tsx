
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Paperclip, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/data";

interface CaseChatProps {
    chatHistory: ChatMessage[];
    doctorName: string;
    farmerName: string;
}

export function CaseChat({ chatHistory, doctorName, farmerName }: CaseChatProps) {
    const [messages, setMessages] = useState<ChatMessage[]>(chatHistory);
    const [newMessage, setNewMessage] = useState('');

    const handleSendMessage = () => {
        if (newMessage.trim() === '') return;
        
        const message: ChatMessage = {
            sender: 'farmer', // Assuming the current user is the farmer
            message: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages([...messages, message]);
        setNewMessage('');
        // Here you would typically send the message to your backend
    };

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('');
    }

    return (
        <div className="flex flex-col h-full bg-secondary/50 p-4 rounded-lg border">
            <ScrollArea className="flex-grow h-64 pr-4 mb-4">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={cn(
                            "flex items-end gap-2",
                            msg.sender === 'farmer' ? "justify-end" : "justify-start"
                        )}>
                            {msg.sender === 'doctor' && (
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{getInitials(doctorName)}</AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-xs rounded-lg p-3 text-sm",
                                msg.sender === 'farmer' ? "bg-primary text-primary-foreground" : "bg-background"
                            )}>
                                <p>{msg.message}</p>
                                <p className={cn(
                                    "text-xs mt-1",
                                    msg.sender === 'farmer' ? "text-primary-foreground/70" : "text-muted-foreground"
                                )}>{msg.timestamp}</p>
                            </div>
                             {msg.sender === 'farmer' && (
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{getInitials(farmerName)}</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground pt-10">
                            Start the conversation with the doctor.
                        </div>
                    )}
                </div>
            </ScrollArea>
            <div className="flex items-center gap-2">
                <Input 
                    placeholder="Type your message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                    <span className="sr-only">Attach image</span>
                </Button>
                <Button size="icon" onClick={handleSendMessage}>
                    <Send className="h-5 w-5" />
                    <span className="sr-only">Send</span>
                </Button>
            </div>
        </div>
    );
}
