import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createTransactionAPI } from '@/lib/api';

export default function TransactionApplication() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    account_id: '',
    transaction_type: '',
    amount: '',
    location: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await createTransactionAPI({
        customerId: formData.account_id,
        amount: parseFloat(formData.amount),
        location: formData.location,
      });

      toast({
        title: 'Transaction Submitted',
        description: 'Your transaction has been received and is being processed.',
      });

      setFormData({
        account_id: '',
        transaction_type: '',
        amount: '',
        location: '',
      });

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: error instanceof Error ? error.message : 'Failed to submit transaction',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate('/apply-choice')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Application Type
          </Button>
        </div>

        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <CreditCard className="h-16 w-16 text-primary" />
          </div>
          <h1 className="mb-2 text-4xl font-bold text-foreground">Transaction Application</h1>
          <p className="text-muted-foreground">Fill in your transaction details</p>
        </div>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle>Transaction Form</CardTitle>
            <CardDescription>Please provide accurate transaction information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="account_id">Account ID</Label>
                <Input
                  id="account_id"
                  value={formData.account_id}
                  onChange={(e) => setFormData({ ...formData, account_id: e.target.value })}
                  required
                  placeholder="Enter your account ID"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="transaction_type">Transaction Type</Label>
                <Select 
                  value={formData.transaction_type} 
                  onValueChange={(value) => setFormData({ ...formData, transaction_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select transaction type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="deposit">Deposit</SelectItem>
                    <SelectItem value="withdrawal">Withdrawal</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                    <SelectItem value="payment">Payment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  placeholder="Enter transaction amount"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  placeholder="Enter transaction location"
                />
              </div>

              <Button type="submit" className="w-full">
                Submit Transaction
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
