import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFraud } from '@/contexts/FraudContext';
import { AlertTriangle, CheckCircle, Clock, Users } from 'lucide-react';

export function FraudReports() {
  const { fraudCases } = useFraud();

  const flaggedCount = fraudCases.filter((c) => c.status === 'flagged').length;
  const clearedCount = fraudCases.filter((c) => c.status === 'cleared').length;
  const pendingCount = fraudCases.filter((c) => c.status === 'pending').length;
  const assignedCount = fraudCases.filter((c) => c.assigned_to).length;

  return (
    <div className="grid gap-4 md:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Flagged Cases</CardTitle>
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{flaggedCount}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Cleared Cases</CardTitle>
          <CheckCircle className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{clearedCount}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          <Clock className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{pendingCount}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assigned</CardTitle>
          <Users className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{assignedCount}</div>
        </CardContent>
      </Card>
    </div>
  );
}
