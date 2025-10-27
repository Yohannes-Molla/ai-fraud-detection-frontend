import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useFraud } from '@/contexts/FraudContext';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/StatusBadge';
import { Eye } from 'lucide-react';

export default function AnalystDashboard() {
  const { user } = useAuth();
  const { fraudCases, fetchFraudCases } = useFraud();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'FRAUD_ANALYST') {
      navigate('/login');
      return;
    }
    fetchFraudCases();
  }, [user, navigate]);

  const assignedCases = fraudCases.filter((c) => c.assigned_to == user?.id.toString());

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">My Assigned Cases</CardTitle>
            <CardDescription>Review and manage fraud cases assigned to you</CardDescription>
          </CardHeader>
          <CardContent>
            {assignedCases.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">No cases assigned to you yet</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Case ID</TableHead>
                    <TableHead>Applicant Name</TableHead>
                    <TableHead>NID</TableHead>
                    <TableHead>Loan Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignedCases.map((fraudCase) => (
                    <TableRow key={fraudCase.id}>
                      <TableCell className="font-medium">{fraudCase.id}</TableCell>
                      <TableCell>{fraudCase.applicant.full_name ? fraudCase.applicant.full_name :" _ " }</TableCell>
                      <TableCell>{fraudCase.applicant.NID}</TableCell>
                      <TableCell>${fraudCase.loan.loan_amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <StatusBadge status={fraudCase.status} />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/analyst/fraud/${fraudCase.id}`)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
