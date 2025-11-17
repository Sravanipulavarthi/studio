
"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Paperclip, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, DocumentData, Timestamp } from 'firebase/firestore';

// Define a more specific type for incoming chat messages from Firestore
interface FirestoreChatMessage extends DocumentData {
    sender: 'farmer' | 'doctor';
    message: string;
    timestamp: Timestamp | null;
    userId: string;
}

// Define the type for chat messages displayed in the UI
export interface ChatMessage {
    id: string;
    sender: 'farmer' | 'doctor';
    message: string;
    timestamp: string;
}

interface CaseChatProps {
    caseId: string;
    doctorName: string;
    farmerName: string;
}

export function CaseChat({ caseId, doctorName, farmerName }: CaseChatProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const firestore = useFirestore();
    const { user } = useUser();
    const scrollAreaRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        if (!firestore || !caseId) return;

        const messagesCollection = collection(firestore, `cases/${caseId}/chat`);
        const q = query(messagesCollection, orderBy("timestamp", "asc"));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const msgs: ChatMessage[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data() as FirestoreChatMessage;
                msgs.push({
                    id: doc.id,
                    sender: data.sender,
                    message: data.message,
                    timestamp: data.timestamp?.toDate()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || 'sending...',
                });
            });
            setMessages(msgs);
        });

        return () => unsubscribe();
    }, [firestore, caseId]);
    
    useEffect(() => {
        // Scroll to bottom when messages change
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages]);


    const handleSendMessage = async () => {
        if (newMessage.trim() === '' || !firestore || !user) return;
        
        const messagesCollection = collection(firestore, `cases/${caseId}/chat`);

        // A real app would have more robust role management.
        // We'll assume the current user's role based on their display name for this demo.
        const senderRole = user.displayName === doctorName ? 'doctor' : 'farmer';

        await addDoc(messagesCollection, {
            sender: senderRole,
            message: newMessage,
            timestamp: serverTimestamp(),
            userId: user.uid,
        });
        
        setNewMessage('');
    };

    const getInitials = (name: string) => {
        if (!name) return "U";
        return name.split(' ').map(n => n[0]).join('');
    }

    return (
        <div className="flex flex-col h-full bg-secondary/50 p-4 rounded-lg border">
            <ScrollArea className="flex-grow h-64 pr-4 mb-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={msg.id || index} className={cn(
                            "flex items-end gap-2",
                            // This is a simplified logic. A real app would compare user IDs.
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
                                    <AvatarFallback>{user?.displayName?.[0] || getInitials(farmerName)}</AvatarFallback>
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
                    disabled={!firestore}
                />
                <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                    <span className="sr-only">Attach image</span>
                </Button>
                <Button size="icon" onClick={handleSendMessage} disabled={!firestore || !newMessage}>
                    <Send className="h-5 w-5" />
                    <span className="sr-only">Send</span>
                </Button>
            </div>
        </div>
    );
}
