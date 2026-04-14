import { motion } from 'motion/react';
import { ExternalLink, Bookmark } from 'lucide-react';

interface FeaturedJobsProps {
  onApplyClick: () => void;
}

export default function FeaturedJobs({ onApplyClick }: FeaturedJobsProps) {
  const jobs = [
    {
      title: "Senior Urban Planner",
      ministry: "Ministry of Physical Planning",
      type: "Full-time",
      location: "Ikeja, Lagos",
      tag: "New",
      tagClass: "bg-primary-fixed text-on-primary-fixed-variant"
    },
    {
      title: "Head of Digital Health",
      ministry: "Ministry of Health",
      type: "Contract",
      location: "Island, Lagos",
      tag: "Featured",
      tagClass: "bg-surface-container-high text-on-surface-variant"
    },
    {
      title: "Lead IT Architect",
      ministry: "Ministry of Science & Tech",
      type: "Full-time",
      location: "Alausa, Lagos",
      tag: "Urgent",
      tagClass: "bg-tertiary-container text-on-tertiary-container"
    }
  ];

  return (
    <section className="bg-surface-container-low py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl font-headline font-black text-primary">Featured Opportunities</h2>
          <a className="text-on-secondary-fixed-variant font-headline font-extrabold uppercase tracking-widest text-sm flex items-center gap-2 hover:underline" href="#">
            All Openings <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jobs.map((job, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-container-lowest p-8 rounded-2xl transition-all hover:translate-y-[-8px] hover:shadow-2xl group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 ${job.tagClass} text-[10px] font-bold uppercase tracking-widest rounded-full`}>
                  {job.tag}
                </span>
                <button className="text-outline-variant hover:text-primary transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">
                {job.title}
              </h3>
              <p className="text-on-surface-variant text-sm mb-6">{job.ministry}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-surface-container-high rounded text-xs font-medium text-on-surface-variant">
                  {job.type}
                </span>
                <span className="px-3 py-1 bg-surface-container-high rounded text-xs font-medium text-on-surface-variant">
                  {job.location}
                </span>
              </div>
              <button 
                onClick={onApplyClick}
                className="w-full py-4 bg-primary text-on-primary font-headline font-bold uppercase tracking-widest rounded-xl hover:shadow-xl transition-all active:scale-95"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
