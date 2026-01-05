import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Job, JobsByYear } from '@/lib/types';
import { useAuth } from './useAuth';
import { toast } from 'sonner';

export function useJobs() {
  return useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Job[];
    },
  });
}

export function useJobsByYear() {
  const { data: jobs, ...rest } = useJobs();

  const jobsByYear: JobsByYear = {};
  
  if (jobs) {
    jobs.forEach((job) => {
      const year = new Date(job.created_at).getFullYear().toString();
      if (!jobsByYear[year]) {
        jobsByYear[year] = [];
      }
      jobsByYear[year].push(job);
    });
  }

  const sortedYears = Object.keys(jobsByYear).sort((a, b) => parseInt(b) - parseInt(a));

  return { jobsByYear, sortedYears, ...rest };
}

export function useAdminJobs() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['admin-jobs', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('posted_by', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Job[];
    },
    enabled: !!user,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (job: Omit<Job, 'id' | 'created_at' | 'updated_at' | 'posted_by'>) => {
      if (!user) throw new Error('Must be logged in');

      const { data, error } = await supabase
        .from('jobs')
        .insert({ ...job, posted_by: user.id })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['admin-jobs'] });
      toast.success('Job posted successfully!');
    },
    onError: (error) => {
      toast.error('Failed to post job: ' + error.message);
    },
  });
}

export function useUpdateJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...job }: Partial<Job> & { id: string }) => {
      const { data, error } = await supabase
        .from('jobs')
        .update(job)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['admin-jobs'] });
      toast.success('Job updated successfully!');
    },
    onError: (error) => {
      toast.error('Failed to update job: ' + error.message);
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['admin-jobs'] });
      toast.success('Job deleted successfully!');
    },
    onError: (error) => {
      toast.error('Failed to delete job: ' + error.message);
    },
  });
}
