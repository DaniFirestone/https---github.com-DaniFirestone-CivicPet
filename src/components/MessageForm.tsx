'use client';
import { useState } from 'react';
import { censorCelebratoryMessage, type CensorCelebratoryMessageOutput } from '@/ai/flows/censor-celebratory-message';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Send, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function MessageForm() {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CensorCelebratoryMessageOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim()) {
      toast({
        title: "Empty Message",
        description: "Please write a message before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const censoredResult = await censorCelebratoryMessage({ message });
      setResult(censoredResult);
      if (censoredResult.isSafe) {
        toast({
          title: "Message Submitted!",
          description: "Your message is approved and will be displayed soon.",
        });
      }
    } catch (error) {
      console.error("Censorship failed:", error);
      toast({
        title: "Error",
        description: "Could not process your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Write a fun, positive message for everyone to see!"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          maxLength={140}
          disabled={isLoading}
        />
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">{message.length}/140</p>
          <Button type="submit" disabled={isLoading || !message.trim()}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Submit Message
          </Button>
        </div>
      </form>

      {result && (
        <Alert variant={result.isSafe ? 'default' : 'destructive'}>
          {result.isSafe ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <XCircle className="h-4 w-4" />
          )}
          <AlertTitle>
            {result.isSafe ? "Message Approved" : "Message Modified"}
          </AlertTitle>
          <AlertDescription>
            <strong>Your final message:</strong> "{result.censoredMessage}"
            {!result.isSafe && <p className="mt-2 text-xs">Some content was modified to meet community guidelines.</p>}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
