import { motion } from 'motion/react';
import { FileText, Download, Clock, CheckCircle2, XCircle, AlertCircle, LogOut, User } from 'lucide-react';

interface Application {
  id: string;
  role: string;
  ministry: string;
  status: 'Pending' | 'Reviewed' | 'Interview' | 'Accepted' | 'Rejected';
  date: string;
}

interface DashboardProps {
  onLogout: () => void;
  onViewForm: (app: Application) => void;
}

export default function Dashboard({ onLogout, onViewForm }: DashboardProps) {
  const applications: Application[] = [
    {
      id: "LSG-2024-001",
      role: "Senior Urban Planner",
      ministry: "Ministry of Physical Planning",
      status: "Interview",
      date: "2024-03-15"
    },
    {
      id: "LSG-2024-042",
      role: "Digital Health Specialist",
      ministry: "Ministry of Health",
      status: "Pending",
      date: "2024-04-02"
    }
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Accepted': return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      case 'Interview': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Reviewed': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Accepted': return <CheckCircle2 className="w-4 h-4" />;
      case 'Rejected': return <XCircle className="w-4 h-4" />;
      case 'Interview': return <AlertCircle className="w-4 h-4" />;
      case 'Reviewed': return <Clock className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-primary mb-2">Candidate Dashboard</h1>
          <p className="text-on-surface-variant">Welcome back, Babarinde Paul. Track your progress and manage your applications.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 bg-surface-container rounded-xl">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-on-primary font-bold">
              BP
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-primary">Babarinde Paul</div>
              <div className="text-xs text-on-surface-variant">Candidate ID: #88291</div>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="p-3 text-error hover:bg-error-container rounded-xl transition-colors"
            title="Logout"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
            <h2 className="text-xl font-headline font-bold text-primary mb-6 flex items-center gap-2">
              <User className="w-5 h-5" /> Profile Completion
            </h2>
            <div className="space-y-4">
              <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  className="h-full bg-primary hero-gradient"
                />
              </div>
              <p className="text-sm text-on-surface-variant font-medium">85% Complete - Almost there!</p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" /> NIN Verified
                </li>
                <li className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" /> Academic Records
                </li>
                <li className="flex items-center gap-2 text-sm text-amber-600">
                  <AlertCircle className="w-4 h-4" /> Professional Certs (1 pending)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="lg:col-span-2">
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/10 overflow-hidden">
            <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center">
              <h2 className="text-xl font-headline font-bold text-primary">Recent Applications</h2>
              <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold rounded-full">
                {applications.length} Active
              </span>
            </div>
            <div className="divide-y divide-outline-variant/10">
              {applications.map((app) => (
                <div key={app.id} className="p-8 hover:bg-surface-container-lowest transition-colors group">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-surface-container rounded-2xl group-hover:bg-primary-fixed transition-colors">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-headline font-bold text-on-surface group-hover:text-primary transition-colors">
                          {app.role}
                        </h3>
                        <p className="text-sm text-on-surface-variant">{app.ministry}</p>
                        <p className="text-xs text-outline mt-1">Applied on {app.date}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusStyle(app.status)}`}>
                        {getStatusIcon(app.status)}
                        {app.status}
                      </span>
                      <div className="flex gap-2 ml-auto sm:ml-0">
                        <button 
                          onClick={() => onViewForm(app)}
                          className="p-2 text-primary hover:bg-primary-fixed rounded-lg transition-colors"
                          title="View Form"
                        >
                          <FileText className="w-5 h-5" />
                        </button>
                        <button 
                          className="p-2 text-primary hover:bg-primary-fixed rounded-lg transition-colors"
                          title="Download PDF"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
