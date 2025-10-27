import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CreditCard, ArrowLeft } from 'lucide-react';

export default function ApplicationChoice() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>

        <div className="mb-12 text-center">
          <h1 className="mb-2 text-4xl font-bold text-foreground">Choose Application Type</h1>
          <p className="text-muted-foreground">Select the type of application you want to submit</p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <Card className="cursor-pointer transition-all hover:shadow-lg" onClick={() => navigate('/apply/loan')}>
            <CardHeader className="text-center">
              <div className="mb-4 flex justify-center">
                <Shield className="h-16 w-16 text-primary" />
              </div>
              <CardTitle className="text-2xl">Loan Application</CardTitle>
              <CardDescription>Apply for a personal or business loan</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => navigate('/apply/loan')}>
                Apply for Loan
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-all hover:shadow-lg" onClick={() => navigate('/apply/transaction')}>
            <CardHeader className="text-center">
              <div className="mb-4 flex justify-center">
                <CreditCard className="h-16 w-16 text-primary" />
              </div>
              <CardTitle className="text-2xl">Transaction</CardTitle>
              <CardDescription>Submit a financial transaction request</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => navigate('/apply/transaction')}>
                Make Transaction
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
