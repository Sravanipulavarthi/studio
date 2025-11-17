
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
import { doctors } from '@/lib/data';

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
    userId: string;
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
    
    // This is a simple way to determine the doctor's UID.
    // In a real app, this would come from the user's profile data.
    const doctor = doctors.find(d => d.name === doctorName);
    const doctorId = doctor ? `doctor-${doctor.id}` : null; // Simulated UID for demo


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
                    userId: data.userId,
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
    
    const isDoctor = (userId: string) => {
        // This is a mock check. In a real application, you'd have roles in the user profile.
        const doctorUser = doctors.find(d => d.name === user?.displayName);
        return !!doctorUser;
    }


    return (
        <div className="flex flex-col h-full bg-secondary/50 p-4 rounded-lg border">
            <ScrollArea className="flex-grow h-64 pr-4 mb-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={cn(
                            "flex items-end gap-2",
                            msg.userId === user?.uid ? "justify-end" : "justify-start"
                        )}>
                            {msg.userId !== user?.uid && (
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{getInitials(doctorName)}</AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-xs rounded-lg p-3 text-sm",
                                msg.userId === user?.uid ? "bg-primary text-primary-foreground" : "bg-background"
                            )}>
                                <p>{msg.message}</p>
                                <p className={cn(
                                    "text-xs mt-1",
                                    msg.userId === user?.uid ? "text-primary-foreground/70" : "text-muted-foreground"
                                )}>{msg.timestamp}</p>
                            </div>
                             {msg.userId === user?.uid && (
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{user?.displayName?.[0]}</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground pt-10">
                            Start the conversation.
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
                    disabled={!firestore || !user}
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
