import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { JobCard } from '@/components/JobCard';
import { JobDialog } from '@/components/JobDialog';
import { YearFilter } from '@/components/YearFilter';
import { useJobsByYear } from '@/hooks/useJobs';
import { Job } from '@/lib/types';
import { Briefcase, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const Index = () => {
  const { jobsByYear, sortedYears, isLoading } = useJobsByYear();
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [search, setSearch] = useState('');

  const filteredJobs = selectedYear ? jobsByYear[selectedYear] || [] : Object.values(jobsByYear).flat();
  const searchedJobs = filteredJobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Briefcase className="h-4 w-4" />
            Find Your Dream Career
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Discover <span className="gradient-text">Amazing Jobs</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Browse the latest opportunities and take the next step in your career journey.
          </p>
          
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search jobs by title, company, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 text-base"
            />
          </div>
        </section>

        {/* Year Filter */}
        <section className="mb-8">
          <YearFilter years={sortedYears} selectedYear={selectedYear} onYearSelect={setSelectedYear} />
        </section>

        {/* Jobs Grid */}
        <section>
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 rounded-lg bg-secondary animate-pulse" />
              ))}
            </div>
          ) : searchedJobs.length === 0 ? (
            <div className="text-center py-16">
              <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
              <p className="text-muted-foreground">Check back later for new opportunities.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {searchedJobs.map((job, i) => (
                <div key={job.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                  <JobCard job={job} onClick={() => setSelectedJob(job)} />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <JobDialog job={selectedJob} open={!!selectedJob} onOpenChange={() => setSelectedJob(null)} />
    </div>
  );
};

export default Index;