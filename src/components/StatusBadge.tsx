import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: 'flagged' | 'cleared' | 'pending' | 'approved' | 'rejected';
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
    flagged: { variant: 'destructive', label: 'Flagged' },
    cleared: { variant: 'default', label: 'Cleared' },
    pending: { variant: 'secondary', label: 'Pending' },
    approved: { variant: 'default', label: 'Approved' },
    rejected: { variant: 'destructive', label: 'Rejected' },
  };

  const config = variants[status] || variants.pending;

  return <Badge variant={config.variant}>{config.label}</Badge>;
};
