import { Users, Briefcase, TrendingUp, DollarSign, Globe, Activity, ArrowUpRight, Clock, Eye } from 'lucide-react';

const stats = [
  { label: 'Total Users', value: '183', change: '+41 this week', up: true, icon: Users, color: 'bg-blue-500', bg: 'bg-blue-50' },
  { label: 'Active Jobs', value: '47', change: '+12 this week', up: true, icon: Briefcase, color: 'bg-emerald-500', bg: 'bg-emerald-50' },
  { label: 'Total Revenue', value: '$2,840', change: 'First month', up: true, icon: DollarSign, color: 'bg-violet-500', bg: 'bg-violet-50' },
  { label: 'Avg. Salary Posted', value: '$138K', change: 'Baseline', up: true, icon: TrendingUp, color: 'bg-orange-500', bg: 'bg-orange-50' },
  { label: 'Countries Reached', value: '11', change: '+3 this week', up: true, icon: Globe, color: 'bg-cyan-500', bg: 'bg-cyan-50' },
  { label: 'Total Applications', value: '312', change: '+89 this week', up: true, icon: Activity, color: 'bg-rose-500', bg: 'bg-rose-50' },
];

const recentActivity = [
  { type: 'new_user', message: 'Sarah Chen signed up as a Web3 Developer', time: '18 min ago', color: 'bg-blue-500' },
  { type: 'new_job', message: 'Nexus Labs posted "Junior Solidity Engineer" — $95K', time: '47 min ago', color: 'bg-emerald-500' },
  { type: 'application', message: 'Alex Rivera applied to "DeFi Analyst" at TokenEdge', time: '1 hr ago', color: 'bg-violet-500' },
  { type: 'new_user', message: 'James Park created an account', time: '2 hrs ago', color: 'bg-blue-500' },
  { type: 'new_job', message: 'CryptoTax Pro posted "Tax Compliance Intern" — $38K', time: '3 hrs ago', color: 'bg-emerald-500' },
  { type: 'application', message: 'Priya Kapoor applied to "NFT Data Auditor" at MintTrack', time: '5 hrs ago', color: 'bg-violet-500' },
  { type: 'new_user', message: 'Omar Al-Rashid registered from UAE', time: 'Yesterday', color: 'bg-blue-500' },
  { type: 'new_job', message: 'ChainBridge posted "Smart Contract Dev" — $120K', time: 'Yesterday', color: 'bg-emerald-500' },
];

const topJobs = [
  { title: 'Junior Solidity Engineer', company: 'Nexus Labs', location: 'Remote', salary: '$95K', views: 214, applicants: 18, tag: 'Hot' },
  { title: 'DeFi Analyst', company: 'TokenEdge', location: 'Remote', salary: '$88K', views: 178, applicants: 13, tag: '' },
  { title: 'Smart Contract Developer', company: 'ChainBridge', location: 'Dubai, UAE', salary: '$120K', views: 154, applicants: 11, tag: 'New' },
  { title: 'NFT Data Auditor', company: 'MintTrack', location: 'Remote', salary: '$78K', views: 130, applicants: 9, tag: '' },
  { title: 'Tax Compliance Intern', company: 'CryptoTax Pro', location: 'Singapore', salary: '$38K', views: 97, applicants: 7, tag: 'New' },
];

const categoryBreakdown = [
  { label: 'Smart Contract Dev', count: 14, pct: 30 },
  { label: 'DeFi & Protocol', count: 9, pct: 19 },
  { label: 'Tax & Compliance', count: 8, pct: 17 },
  { label: 'NFT & Royalties', count: 6, pct: 13 },
  { label: 'Data & Analytics', count: 5, pct: 11 },
  { label: 'Other Web3', count: 5, pct: 10 },
];

const barColors = ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-orange-500', 'bg-cyan-500', 'bg-rose-500'];

export default function Overview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>
        <p className="text-slate-500 mt-1 text-sm">Web3 Jobs &amp; Tax/Royalty Platform — launched Jan 25, 2026</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex items-center gap-4">
              <div className={`${stat.bg} p-3 rounded-xl`}>
                <Icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{stat.value}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <ArrowUpRight className="w-4 h-4" />
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Recent Activity */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Recent Activity</h3>
          <ul className="space-y-3">
            {recentActivity.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${item.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 leading-snug">{item.message}</p>
                </div>
                <span className="flex items-center gap-1 text-xs text-slate-400 whitespace-nowrap flex-shrink-0">
                  <Clock className="w-3 h-3" />{item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Job Category Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Jobs by Category</h3>
          <div className="space-y-3">
            {categoryBreakdown.map((cat, i) => (
              <div key={cat.label}>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>{cat.label}</span>
                  <span className="font-semibold">{cat.count}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${barColors[i]}`} style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Jobs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Top Performing Jobs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-6 py-3">Job Title</th>
                <th className="px-6 py-3">Company</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Salary</th>
                <th className="px-6 py-3"><Eye className="inline w-3.5 h-3.5 mr-1" />Views</th>
                <th className="px-6 py-3">Applicants</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topJobs.map((job) => (
                <tr key={job.title} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-slate-800">{job.title}</td>
                  <td className="px-6 py-3 text-slate-500">{job.company}</td>
                  <td className="px-6 py-3 text-slate-500">{job.location}</td>
                  <td className="px-6 py-3 text-emerald-600 font-semibold">{job.salary}</td>
                  <td className="px-6 py-3 text-slate-500">{job.views}</td>
                  <td className="px-6 py-3 text-slate-500">{job.applicants}</td>
                  <td className="px-6 py-3">
                    {job.tag && (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${job.tag === 'Hot' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                        }`}>{job.tag}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
