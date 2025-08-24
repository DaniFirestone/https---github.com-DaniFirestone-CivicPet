import MessageForm from '@/components/MessageForm';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function MessagePage() {
  return (
      <Card>
        <CardHeader>
          <CardTitle>Send a Message</CardTitle>
          <CardDescription>Submit a celebratory message to be displayed on the CivicPet. All messages are reviewed for appropriateness.</CardDescription>
        </CardHeader>
        <CardContent>
          <MessageForm />
        </CardContent>
      </Card>
  );
}
