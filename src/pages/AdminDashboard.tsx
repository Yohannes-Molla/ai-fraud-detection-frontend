import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useFraud } from '@/contexts/FraudContext';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/StatusBadge';
import { Eye, Search } from 'lucide-react';
import { AddAnalystDialog } from '@/components/AddAnalystDialog';
import { FraudReports } from '@/components/FraudReports';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { fraudCases, fetchFraudCases } = useFraud();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (!user || user.role !== 'SYSTEM_ADMIN') {
      navigate('/login');
      return;
    }
    fetchFraudCases();
  }, [user, navigate]);

  const filteredCases = fraudCases.filter((fraudCase) => {
    const matchesSearch =
      fraudCase.applicant.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fraudCase.applicant.NID.includes(searchQuery) ||
      fraudCase.id.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || fraudCase.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <FraudReports />

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">All Fraud Cases</CardTitle>
                <CardDescription>Manage and review all flagged loan applications</CardDescription>
              </div>
              <AddAnalystDialog />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name, NID, or case ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cases</SelectItem>
                  <SelectItem value="flagged">Flagged</SelectItem>
                  <SelectItem value="cleared">Cleared</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case ID</TableHead>
                  <TableHead>Applicant Name</TableHead>
                  <TableHead>NID</TableHead>
                  <TableHead>Loan Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCases.map((fraudCase, k) => {

                  return (
                  <TableRow key={k}>
                    <TableCell className="font-medium">{fraudCase.id}</TableCell>
                    <TableCell>{fraudCase.applicant.full_name}</TableCell>
                    <TableCell>{fraudCase.applicant.NID}</TableCell>
                    <TableCell>${fraudCase.loan.loan_amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <StatusBadge status={fraudCase.status} />
                    </TableCell>
                    <TableCell>{fraudCase.assigned_to || 'Unassigned'}</TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/admin/fraud/${fraudCase.id}`)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  )})
                }
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
