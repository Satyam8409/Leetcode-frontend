import { useState, useEffect } from 'react';
import axiosClient from '../utils/axiosClien';

const SubmissionHistory = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get(`/problem/allSubmitSolution/${problemId}`);
        console.log('API response:', response.data);
        setSubmissions(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch submission history');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [problemId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'badge-success';
      case 'wrong': return 'badge-error';
      case 'error': return 'badge-warning';
      case 'pending': return 'badge-info';
      default: return 'badge-neutral';
    }
  };

  const formatMemory = (memory) => {
    if (memory < 1024) return `${memory} kB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-violet-500"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-2 text-slate-200">
      <h2 className="text-lg font-bold mb-4 text-center text-white">Submission History</h2>
      
      {submissions.length === 0 ? (
        <div className="rounded-lg border border-white/10 bg-[#1B2238] p-4 text-slate-300">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>No submissions found for this problem</span>
          </div>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border border-white/10">
            <table className="table table-zebra w-full bg-[#171E32] text-slate-200">
              <thead className="bg-[#202840] text-slate-300">
                <tr>
                  <th className="text-slate-300">#</th>
                  <th className="text-slate-300">Language</th>
                  <th className="text-slate-300">Status</th>
                  <th className="text-slate-300">Runtime</th>
                  <th className="text-slate-300">Memory</th>
                  <th className="text-slate-300">Test Cases</th>
                  <th className="text-slate-300">Submitted</th>
                  <th className="text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions?.map((sub, index) => (
                  <tr key={sub._id} className="border-white/10 hover:bg-[#202840]">
                    <td className="text-slate-400">{index + 1}</td>
                    <td className="font-mono text-violet-300">{sub.language}</td>
                    <td>
                      <span className={`badge ${getStatusColor(sub.status)}`}>
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </span>
                    </td>
                    
                    <td className="font-mono text-slate-300">{sub.runtime}sec</td>
                    <td className="font-mono text-slate-300">{formatMemory(sub.memory)}</td>
                    <td className="font-mono text-slate-300">{sub.testCasesPassed}/{sub.testCasesTotal}</td>
                    <td className="text-slate-400">{formatDate(sub.createdAt)}</td>
                    <td>
                      <button className="btn btn-sm btn-outline border-violet-400/50 text-violet-300 hover:bg-violet-500 hover:text-white" onClick={() => setSelectedSubmission(sub)}>Code </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-sm text-slate-400">
            Showing {submissions.length} submissions
          </p>
        </>
      )}

      {/* Code View Modal */}
      {selectedSubmission && (
        <div className="modal modal-open bg-black/60 backdrop-blur-md">
          <div className="modal-box w-11/12 max-w-5xl border border-violet-500/30 bg-[#171E32] text-slate-200">
            <h3 className="font-bold text-lg mb-4 text-white">
              Submission Details: {selectedSubmission.language}
            </h3>
            
            <div className="mb-4">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className={`badge ${getStatusColor(selectedSubmission.status)}`}>
                  {selectedSubmission.status}
                </span>
                <span className="badge badge-outline border-white/20 text-slate-300">
                  Runtime: {selectedSubmission.runtime}s
                </span>
                <span className="badge badge-outline border-white/20 text-slate-300">
                  Memory: {formatMemory(selectedSubmission.memory)}
                </span>
                <span className="badge badge-outline border-white/20 text-slate-300">
                  Passed: {selectedSubmission.testCasesPassed}/{selectedSubmission.testCasesTotal}
                </span>
              </div>
              
              {selectedSubmission.errorMessage && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-300 mt-2">
                  <div>
                    <span>{selectedSubmission.errorMessage}</span>
                  </div>
                </div>
              )}
            </div>
            
            <pre className="p-4 bg-[#090D16] text-slate-200 rounded-lg overflow-x-auto border border-white/10">
              <code>{selectedSubmission.code}</code>
            </pre>
            
            <div className="modal-action">
              <button className="btn btn-sm btn-outline border-slate-500 text-slate-200 hover:bg-violet-600 hover:border-violet-600" onClick={() => setSelectedSubmission(null)}> Close </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionHistory;
