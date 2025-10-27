import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createLoanApplicationAPI } from '@/lib/api';

export default function LoanApplication() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customerId:'',
    TIN: '',
    NID: '',
    phone_number: '',
    full_name: '',
    gender: '',
    loan_amount: '',
    loan_purpose: '',
    total_years: '',
    interest_rate: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await createLoanApplicationAPI({
        customerId: Number(formData.customerId), // Using NID as customer ID
        loanAmount: parseFloat(formData.loan_amount),
        loanPurpose: formData.loan_purpose,
        totalLoanYears: parseInt(formData.total_years),
      });

      toast({
        title: 'Loan Application Submitted',
        description: 'Your application has been received and is being processed.',
      });

      setFormData({
        customerId:'',
        TIN: '',
        NID: '',
        phone_number: '',
        full_name: '',
        gender: '',
        loan_amount: '',
        loan_purpose: '',
        total_years: '',
        interest_rate: '',
      });
      setStep(1);

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: error instanceof Error ? error.message : 'Failed to submit application',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>

        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          <h1 className="mb-2 text-4xl font-bold text-foreground">Loan Application</h1>
          <p className="text-muted-foreground">Fill in your details to apply for a loan</p>
        </div>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle>Application Form - Step {step} of 2</CardTitle>
            <CardDescription>
              {step === 1 
                ? 'Please provide your personal information' 
                : 'Please provide loan details'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
              <form onSubmit={handleNext} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerId">Account number</Label>
                  <Input
                      id="customerId"
                      value={formData.customerId}
                      onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                      required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="TIN">TIN (Tax Identification Number)</Label>
                  <Input
                    id="TIN"
                    value={formData.TIN}
                    onChange={(e) => setFormData({ ...formData, TIN: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="NID">NID (National ID)</Label>
                  <Input
                    id="NID"
                    value={formData.NID}
                    onChange={(e) => setFormData({ ...formData, NID: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone_number">Phone Number</Label>
                  <Input
                    id="phone_number"
                    type="tel"
                    value={formData.phone_number}
                    onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full">
                  Next
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loan_amount">Loan Amount</Label>
                  <Input
                    id="loan_amount"
                    type="number"
                    value={formData.loan_amount}
                    onChange={(e) => setFormData({ ...formData, loan_amount: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loan_purpose">Loan Purpose</Label>
                  <Input
                    id="loan_purpose"
                    value={formData.loan_purpose}
                    onChange={(e) => setFormData({ ...formData, loan_purpose: e.target.value })}
                    required
                    placeholder="e.g., Business, Education, Home"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="total_years">Total Years</Label>
                  <Input
                    id="total_years"
                    type="number"
                    value={formData.total_years}
                    onChange={(e) => setFormData({ ...formData, total_years: e.target.value })}
                    required
                    placeholder="Loan duration in years"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest_rate">Interest Rate (%)</Label>
                  <Input
                    id="interest_rate"
                    type="number"
                    step="0.01"
                    value={formData.interest_rate}
                    onChange={(e) => setFormData({ ...formData, interest_rate: e.target.value })}
                    required
                    placeholder="e.g., 5.5"
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={handleBack} className="w-full">
                    Back
                  </Button>
                  <Button type="submit" className="w-full">
                    Submit Application
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
