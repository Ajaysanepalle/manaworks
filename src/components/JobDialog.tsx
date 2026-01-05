import { Job } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2, Calendar, DollarSign, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface JobDialogProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function JobDialog({ job, open, onOpenChange }: JobDialogProps) {
  if (!job) return null;

  const jobTypeColors: Record<string, string> = {
    'full-time': 'bg-success/10 text-success border-success/20',
    'part-time': 'bg-primary/10 text-primary border-primary/20',
    'contract': 'bg-warning/10 text-warning border-warning/20',
    'remote': 'bg-accent/10 text-accent border-accent/20',
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-2xl font-display">{job.title}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 mt-2 text-base">
                <Building2 className="h-4 w-4" />
                {job.company}
              </DialogDescription>
            </div>
            <Badge
              variant="outline"
              className={`${jobTypeColors[job.job_type] || 'bg-secondary'} capitalize`}
            >
              {job.job_type.replace('-', ' ')}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="flex flex-wrap gap-4 p-4 rounded-lg bg-secondary/50">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{job.location}</span>
            </div>
            {job.salary_range && (
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-accent" />
                <span>{job.salary_range}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Posted {format(new Date(job.created_at), 'MMM d, yyyy')}</span>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold mb-3">Description</h3>
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {job.description}
            </p>
          </div>

          {job.requirements && (
            <div>
              <h3 className="font-display font-semibold mb-3">Requirements</h3>
              <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {job.requirements}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
