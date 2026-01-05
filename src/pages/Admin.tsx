import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAdminJobs, useDeleteJob } from '@/hooks/useJobs';
import { Navbar } from '@/components/Navbar';
import { JobForm } from '@/components/JobForm';
import { StatsCard } from '@/components/StatsCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Job } from '@/lib/types';
import { Plus, Briefcase, Calendar, Edit2, Trash2, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function Admin() {
  const { user, loading } = useAuth();
  const { data: jobs, isLoading: jobsLoading } = useAdminJobs();
  const deleteJob = useDeleteJob();
  
  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user || user.email !== 'ajay@gmail.com') {
    return <Navigate to="/auth" replace />;
  }

  const activeJobs = jobs?.filter((j) => j.is_active).length || 0;

  const handleEdit = (job: Job) => {
    setEditingJob(job);
    setFormOpen(true);
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteJob.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Manage your job postings</p>
          </div>
          <Button onClick={() => { setEditingJob(undefined); setFormOpen(true); }} className="gradient-primary gap-2">
            <Plus className="h-4 w-4" />
            Post New Job
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <StatsCard
            title="Total Jobs Posted"
            value={jobs?.length || 0}
            icon={<Briefcase className="h-6 w-6 text-primary-foreground" />}
          />
          <StatsCard
            title="Active Jobs"
            value={activeJobs}
            icon={<CheckCircle className="h-6 w-6 text-primary-foreground" />}
          />
          <StatsCard
            title="This Month"
            value={jobs?.filter((j) => new Date(j.created_at).getMonth() === new Date().getMonth()).length || 0}
            icon={<Calendar className="h-6 w-6 text-primary-foreground" />}
          />
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Your Jobs</h2>
          {jobsLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-24 rounded-lg bg-secondary animate-pulse" />
              ))}
            </div>
          ) : jobs?.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">No jobs posted yet</h3>
                <p className="text-muted-foreground text-sm mb-4">Create your first job posting to get started.</p>
                <Button onClick={() => setFormOpen(true)} className="gradient-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Post Your First Job
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {jobs?.map((job) => (
                <Card key={job.id} className="hover:border-primary/30 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold truncate">{job.title}</h3>
                          <Badge variant={job.is_active ? 'default' : 'secondary'} className="text-xs">
                            {job.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {job.company} • {job.location} • Posted {format(new Date(job.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(job)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setDeleteId(job.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <JobForm job={editingJob} open={formOpen} onOpenChange={setFormOpen} />

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Job?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}