import { motion } from 'motion/react';
import { Briefcase, Building2, Users } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      label: "Active Job Roles Available",
      value: "2,500+",
      icon: Briefcase,
      className: "bg-surface-container-lowest md:col-span-2 text-primary",
      iconColor: "text-primary"
    },
    {
      label: "Hiring Ministries",
      value: "42",
      icon: Building2,
      className: "bg-primary text-on-primary",
      iconColor: "text-on-primary"
    },
    {
      label: "Total Workforce",
      value: "120k",
      icon: Users,
      className: "bg-tertiary-fixed text-on-tertiary-fixed",
      iconColor: "text-on-tertiary-fixed"
    }
  ];

  return (
    <section className="bg-surface-container-low py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.className} p-8 rounded-2xl flex flex-col justify-between group hover:shadow-xl transition-all duration-300`}
            >
              <div className="mb-4">
                <stat.icon className={`${stat.iconColor} w-10 h-10`} />
              </div>
              <div>
                <div className="text-5xl font-headline font-black mb-2">{stat.value}</div>
                <div className="font-medium uppercase tracking-widest text-sm opacity-80">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
