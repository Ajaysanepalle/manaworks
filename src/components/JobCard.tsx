import { Job } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2, Calendar, DollarSign, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job;
  onClick?: () => void;
}

export function JobCard({ job, onClick }: JobCardProps) {
  const jobTypeColors: Record<string, string> = {
    'full-time': 'bg-success/10 text-success border-success/20',
    'part-time': 'bg-primary/10 text-primary border-primary/20',
    'contract': 'bg-warning/10 text-warning border-warning/20',
    'remote': 'bg-accent/10 text-accent border-accent/20',
  };

  return (
    <Card
      className="hover-lift cursor-pointer group border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-card"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              {job.title}
            </CardTitle>
            <div className="flex items-center gap-2 mt-1 text-muted-foreground">
              <Building2 className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{job.company}</span>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`${jobTypeColors[job.job_type] || 'bg-secondary text-secondary-foreground'} capitalize whitespace-nowrap`}
          >
            {job.job_type.replace('-', ' ')}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {job.description}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{job.location}</span>
          </div>
          {job.salary_range && (
            <div className="flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-accent" />
              <span>{job.salary_range}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 ml-auto">
            <Clock className="h-4 w-4" />
            <span>{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
