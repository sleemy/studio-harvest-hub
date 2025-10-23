import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { conversations } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Send } from "lucide-react";

export default function MessagesPage() {
  const selectedConversation = conversations[0];

  return (
    <div className="h-[calc(100vh-10rem)]">
      <header className="mb-8">
        <h1 className="text-3xl font-headline font-bold tracking-tight">
          Messages
        </h1>
        <p className="mt-2 text-muted-foreground">
          Communicate directly with your customers.
        </p>
      </header>
      <div className="h-full rounded-lg border bg-card text-card-foreground shadow-sm grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        <aside className="md:col-span-1 lg:col-span-1 border-r">
          <div className="p-4">
            <h2 className="text-xl font-headline font-semibold">Inbox</h2>
          </div>
          <Separator />
          <ScrollArea className="h-[calc(100%-4.5rem)]">
            <div className="p-2">
            {conversations.map((convo) => (
              <button key={convo.id} className={cn("w-full text-left p-3 rounded-lg flex items-start gap-4 transition-colors",
                convo.id === selectedConversation.id ? 'bg-muted' : 'hover:bg-muted/50'
              )}>
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={convo.user.avatar.imageUrl} alt={convo.user.name} data-ai-hint={convo.user.avatar.imageHint} />
                  <AvatarFallback>{convo.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 truncate">
                  <p className="font-semibold">{convo.user.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                </div>
                {convo.unreadCount > 0 && (
                  <div className="mt-1 h-5 w-5 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                    {convo.unreadCount}
                  </div>
                )}
              </button>
            ))}
            </div>
          </ScrollArea>
        </aside>

        <main className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
           <div className="p-4 border-b flex items-center gap-4">
             <Avatar className="h-10 w-10 border">
                <AvatarImage src={selectedConversation.user.avatar.imageUrl} alt={selectedConversation.user.name} data-ai-hint={selectedConversation.user.avatar.imageHint} />
                <AvatarFallback>{selectedConversation.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold">{selectedConversation.user.name}</h3>
           </div>
           <ScrollArea className="flex-1 p-4 md:p-6">
            <div className="space-y-4">
            {selectedConversation.messages.map((message) => (
              <div key={message.id} className={cn("flex items-end gap-2", message.sender === 'seller' ? 'justify-end' : 'justify-start')}>
                {message.sender === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarImage src={selectedConversation.user.avatar.imageUrl} alt={selectedConversation.user.name} data-ai-hint={selectedConversation.user.avatar.imageHint} />
                    <AvatarFallback>{selectedConversation.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div className={cn("max-w-xs lg:max-w-md rounded-lg px-4 py-2", message.sender === 'seller' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                  <p>{message.text}</p>
                  <p className={cn("text-xs mt-1", message.sender === 'seller' ? 'text-primary-foreground/70' : 'text-muted-foreground')}>{message.timestamp}</p>
                </div>
              </div>
            ))}
            </div>
           </ScrollArea>
           <div className="p-4 border-t">
            <form className="flex items-center gap-2">
              <Input placeholder="Type a message..." className="flex-1"/>
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
           </div>
        </main>
      </div>
    </div>
  );
}
