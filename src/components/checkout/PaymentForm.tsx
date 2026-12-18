'use client';

import type { PaymentDetails } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

interface PaymentFormProps {
  onPaymentSubmit: (paymentDetails: PaymentDetails) => void;
}

/**
 * The application has no verified payment gateway yet.
 * This intentionally collects no card data and creates only an unpaid order request.
 */
export default function PaymentForm({ onPaymentSubmit }: PaymentFormProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onPaymentSubmit({ method: 'Pending Payment' });
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Order request</CardTitle>
        <CardDescription>Review the payment status before submitting your order.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Online payment is not enabled</AlertTitle>
          <AlertDescription>
            You can submit an order request, but this application will not collect card details or claim that a payment has been completed. Your order will remain in Pending Payment status.
          </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit} className="w-full">
          <Button type="submit" size="lg" className="w-full">
            Submit order request
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
