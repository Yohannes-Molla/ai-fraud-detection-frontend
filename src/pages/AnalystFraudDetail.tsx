import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useFraud } from '@/contexts/FraudContext';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { ArrowLeft, XCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AnalystFraudDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { getFraudDetails, unlistFraudCase, makeDecision } = useFraud();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fraudCase, setFraudCase] = useState(getFraudDetails(id!));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'FRAUD_ANALYST') {
      navigate('/login');
      return;
    }

    if (!fraudCase || fraudCase.assigned_to != user.id.toString()) {
      navigate('/analyst/dashboard');
    }
  }, [user, fraudCase, navigate]);

  const handleUnlist = () => {
    if (!id) return;
    unlistFraudCase(id);
    setFraudCase(getFraudDetails(id));
    toast({
      title: 'Case Cleared',
      description: 'Fraud case has been removed from the watchlist',
    });
  };

  const handleWhitelist = async () => {
    if (!id) return;
    setLoading(true);
    try {
      await makeDecision(id, 'whitelist', 'Approved by analyst');
      setFraudCase(getFraudDetails(id));
      toast({
        title: 'Whitelisted',
        description: 'Case has been whitelisted successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to whitelist case',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBlacklist = async () => {
    if (!id) return;
    setLoading(true);
    try {
      await makeDecision(id, 'blacklist', 'Flagged as fraud by analyst');
      setFraudCase(getFraudDetails(id));
      toast({
        title: 'Blacklisted',
        description: 'Case has been blacklisted successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to blacklist case',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!fraudCase) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate('/analyst/dashboard')} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Applicant Information</CardTitle>
              <CardDescription>Personal details of the loan applicant</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">{fraudCase.applicant.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">KYC ID</p>
                <p className="font-medium">{fraudCase.applicant.kyc_id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">TIN</p>
                <p className="font-medium">{fraudCase.applicant.TIN}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">NID</p>
                <p className="font-medium">{fraudCase.applicant.NID}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone Number</p>
                <p className="font-medium">{fraudCase.applicant.phone_number}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gender</p>
                <p className="font-medium">{fraudCase.applicant.gender}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loan Details</CardTitle>
              <CardDescription>Information about the loan application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Loan Amount</p>
                <p className="text-2xl font-bold">${fraudCase.loan.loan_amount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Application Time</p>
                <p className="font-medium">{new Date(fraudCase.loan.received_time).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <StatusBadge status={fraudCase.loan.status} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fraud Status</p>
                <StatusBadge status={fraudCase.status} />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>Manage this fraud case</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                onClick={handleWhitelist} 
                disabled={fraudCase.status === 'cleared' || loading}
                className="flex-1"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Whitelist
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleBlacklist} 
                disabled={fraudCase.status === 'cleared' || loading}
                className="flex-1"
              >
                <XCircle className="mr-2 h-4 w-4" />
                Blacklist
              </Button>
            </div>
            <Button variant="outline" onClick={handleUnlist} disabled={fraudCase.status === 'cleared'} className="w-full">
              <XCircle className="mr-2 h-4 w-4" />
              Clear from Watchlist
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
