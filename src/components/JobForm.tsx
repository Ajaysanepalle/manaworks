import { useState, useEffect } from 'react';
import { Job } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCreateJob, useUpdateJob } from '@/hooks/useJobs';

interface JobFormProps {
  job?: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const initialFormState = {
  title: '',
  company: '',
  location: '',
  description: '',
  requirements: '',
  salary_range: '',
  job_type: 'full-time',
  is_active: true,
};

export function JobForm({ job, open, onOpenChange }: JobFormProps) {
  const [form, setForm] = useState(initialFormState);
  const createJob = useCreateJob();
  const updateJob = useUpdateJob();

  const isEditing = !!job;

  useEffect(() => {
    if (job) {
      setForm({
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        requirements: job.requirements || '',
        salary_range: job.salary_range || '',
        job_type: job.job_type,
        is_active: job.is_active,
      });
    } else {
      setForm(initialFormState);
    }
  }, [job]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const jobData = {
      ...form,
      requirements: form.requirements || null,
      salary_range: form.salary_range || null,
    };

    if (isEditing) {
      await updateJob.mutateAsync({ id: job.id, ...jobData });
    } else {
      await createJob.mutateAsync(jobData);
    }

    onOpenChange(false);
    setForm(initialFormState);
  };

  const isLoading = createJob.isPending || updateJob.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {isEditing ? 'Edit Job' : 'Post New Job'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the job details below.'
              : 'Fill in the details to post a new job.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Senior Software Engineer"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company *</Label>
              <Input
                id="company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Tech Corp"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. New York, NY or Remote"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job_type">Job Type *</Label>
              <Select
                value={form.job_type}
                onValueChange={(value) => setForm({ ...form, job_type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="salary_range">Salary Range (Optional)</Label>
            <Input
              id="salary_range"
              value={form.salary_range}
              onChange={(e) => setForm({ ...form, salary_range: e.target.value })}
              placeholder="e.g. $80,000 - $120,000"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the role, responsibilities, and what makes it exciting..."
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requirements">Requirements (Optional)</Label>
            <Textarea
              id="requirements"
              value={form.requirements}
              onChange={(e) => setForm({ ...form, requirements: e.target.value })}
              placeholder="List the skills, experience, and qualifications needed..."
              rows={4}
            />
          </div>

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="gradient-primary">
              {isLoading ? 'Saving...' : isEditing ? 'Update Job' : 'Post Job'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
