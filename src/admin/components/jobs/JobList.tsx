import { useState } from 'react';
import { Trash2, Briefcase, MapPin, DollarSign } from 'lucide-react';
import { useNotification } from '../../../context/NotificationContext';

interface JobListProps {
  onJobDeleted: () => void;
}

const MOCK_JOBS = [
  { _id: 'j1', title: 'Senior Solidity Engineer', company: 'Chainlink', location: 'Remote', salary: '$180K / yr', description: 'Build and audit smart contracts for decentralized oracle networks.', createdAt: '2026-02-01T09:00:00Z' },
  { _id: 'j2', title: 'DeFi Protocol Lead', company: 'Uniswap', location: 'New York, USA', salary: '$195K / yr', description: 'Lead protocol design and implementation for next-gen DeFi primitives.', createdAt: '2026-02-03T11:00:00Z' },
  { _id: 'j3', title: 'Crypto Tax Compliance Officer', company: 'Binance', location: 'Singapore', salary: '$95K / yr', description: 'Oversee global crypto tax reporting, royalty data audits, and compliance.', createdAt: '2026-02-05T08:30:00Z' },
  { _id: 'j4', title: 'NFT Royalty Auditor', company: 'OpenSea', location: 'Remote', salary: '$110K / yr', description: 'Verify and audit NFT royalty distributions across blockchain networks.', createdAt: '2026-02-08T13:00:00Z' },
  { _id: 'j5', title: 'Web3 Data Scientist', company: 'Coinbase', location: 'San Francisco, USA', salary: '$160K / yr', description: 'Analyze on-chain data to power AI-driven tax and royalty insights.', createdAt: '2026-02-10T10:00:00Z' },
  { _id: 'j6', title: 'Tokenomics Strategist', company: 'Polygon', location: 'Remote', salary: '$145K / yr', description: 'Design token economic models for Layer 2 ecosystem growth.', createdAt: '2026-02-12T09:45:00Z' },
  { _id: 'j7', title: 'Blockchain Security Researcher', company: 'Immunefi', location: 'Remote', salary: '$170K / yr', description: 'Identify vulnerabilities in smart contracts and DeFi protocols.', createdAt: '2026-02-14T14:00:00Z' },
  { _id: 'j8', title: 'Web3 Growth Marketer', company: 'Alchemy', location: 'Remote', salary: '$88K / yr', description: 'Drive developer adoption of Web3 infrastructure and API products.', createdAt: '2026-02-16T11:30:00Z' },
  { _id: 'j9', title: 'Smart Contract Auditor', company: 'Trail of Bits', location: 'Remote', salary: '$155K / yr', description: 'Perform in-depth security audits of EVM and Solana smart contracts.', createdAt: '2026-02-18T10:00:00Z' },
  { _id: 'j10', title: 'Crypto Internship — Data & Analytics', company: 'Messari', location: 'New York, USA', salary: '$45K / yr', description: 'Intern role supporting on-chain data analysis and research reports.', createdAt: '2026-02-20T08:00:00Z' },
];

export default function JobList({ onJobDeleted }: JobListProps) {
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const { showNotification } = useNotification();

  const deleteJob = (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    setJobs(jobs.filter((job) => job._id !== id));
    onJobDeleted();
    showNotification('Job listing removed successfully', 'success');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Job Title</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Company</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Location</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Salary</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Posted</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {jobs.map((job) => (
              <tr key={job._id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                      <Briefcase className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{job.title}</div>
                      <div className="text-sm text-slate-500 truncate max-w-xs">{job.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{job.company}</td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  <div className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {job.location}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center text-emerald-600 font-medium">
                    <DollarSign className="w-3 h-3 mr-1" />
                    {job.salary}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(job.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => deleteJob(job._id)}
                    className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
