import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useFraud } from '@/contexts/FraudContext';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { ArrowLeft, UserCheck, XCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function AdminFraudDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, analysts } = useAuth();
  const { getFraudDetails, assignFraudFlag, unlistFraudCase, makeDecision } = useFraud();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fraudCase, setFraudCase] = useState(getFraudDetails(id!));
  const [selectedAnalyst, setSelectedAnalyst] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("getFraudDetails(id!)", getFraudDetails(id!))
    setFraudCase(getFraudDetails(id!));
  }, [id]);

  useEffect(() => {
    if (!user || user.role !== 'SYSTEM_ADMIN') {
      navigate('/login');
      return;
    }

    console.log("ddd", fraudCase);
    // if (!fraudCase) {
    //   navigate('/admin/dashboard');
    // }
  }, [user, fraudCase, navigate]);

  const handleAssign = () => {
    if (!id || !selectedAnalyst) {
      toast({
        title: 'Error',
        description: 'Please select an analyst',
        variant: 'destructive',
      });
      return;
    }
    assignFraudFlag(id, selectedAnalyst);
    setFraudCase(getFraudDetails(id));
    const analyst = analysts.find((a) => a.id.toString() == selectedAnalyst);
    toast({
      title: 'Case Assigned',
      description: `Fraud case has been assigned to ${analyst?.firstName}`,
    });
  };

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
      await makeDecision(id, 'whitelist', 'Approved by admin');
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
      await makeDecision(id, 'blacklist', 'Flagged as fraud by admin');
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
        <Button variant="ghost" onClick={() => navigate('/admin/dashboard')} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <div className="grid gap-4 md:grid-cols-3">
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
                <p className="text-2xl font-bold">${fraudCase.decisionReason}</p>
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
              <div>
                <p className="text-sm text-muted-foreground">Assigned To</p>
                <p className="font-medium">{fraudCase.assigned_to || 'Unassigned'}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Fraud Analysis</CardTitle>
              <CardDescription>Information about Fraud Analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Reason</p>
                <p className="text-2xl font-bold">${fraudCase.reason.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Risk Score</p>
                <p className="font-medium">{new Date(fraudCase.riskScore).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Signal</p>
                <p className="font-medium">{fraudCase.signal}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Final Decision</p>
                <p className="font-medium">{fraudCase.finalDecision}</p>
              </div>
{/*              <div>
                <p className="text-sm text-muted-foreground">Assigned To</p>
                <p className="font-medium">{fraudCase.assigned_to || 'Unassigned'}</p>
              </div>*/}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>Manage this fraud case</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-end gap-4">
              <div className="flex-1 space-y-2">
                <Label htmlFor="analyst">Select Analyst</Label>
                <Select value={selectedAnalyst} onValueChange={setSelectedAnalyst}>
                  <SelectTrigger id="analyst">
                    <SelectValue placeholder="Choose an analyst" />
                  </SelectTrigger>
                  <SelectContent>
                    {analysts.map((analyst) => (
                      <SelectItem key={analyst.id} value={analyst.id.toString()}>
                        {analyst.firstName} ({analyst.lastName})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAssign} disabled={fraudCase.status === 'cleared'}>
                <UserCheck className="mr-2 h-4 w-4" />
                Assign to Analyst
              </Button>
            </div>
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
