import ProblemDescription from './ProblemDescription';
import ProblemEditorial from './ProblemEditorial';
import ProblemSolutions from './ProblemSolutions';
import ProblemSubmissions from './ProblemSubmissions';

const ProblemWorkspaceLeftPanel=({problem, problemId, activeLeftTab, setActiveLeftTab})=>{
    return(
        <div className="flex w-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] shadow-xl shadow-violet-950/20 lg:w-1/2">

            {/* Left Tabs */}
            <div className="tabs tabs-bordered shrink-0 flex-nowrap overflow-x-auto border-b border-white/10 bg-[#151B2D]/80 px-3 sm:px-4">
                <button className={`tab h-10 shrink-0 whitespace-nowrap text-xs font-medium transition-colors sm:text-sm ${activeLeftTab === 'description' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveLeftTab('description')}>Description</button>

                <button className={`tab h-10 shrink-0 whitespace-nowrap text-xs font-medium transition-colors sm:text-sm ${activeLeftTab === 'editorial' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveLeftTab('editorial')}>Editorial</button>

                <button className={`tab h-10 shrink-0 whitespace-nowrap text-xs font-medium transition-colors sm:text-sm ${activeLeftTab === 'solutions' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveLeftTab('solutions')}>Solutions</button>

                <button className={`tab h-10 shrink-0 whitespace-nowrap text-xs font-medium transition-colors sm:text-sm ${activeLeftTab === 'submissions' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveLeftTab('submissions')}>Submissions</button>
            </div>

            {/* Left Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
                {problem && (
                    <>
                        {activeLeftTab === 'description' && (
                            <ProblemDescription problem={problem} />
                        )}

                        {activeLeftTab === 'editorial' && (
                            <ProblemEditorial />
                        )}

                        {activeLeftTab === 'solutions' && (
                            <ProblemSolutions problem={problem} />
                        )}

                        {activeLeftTab === 'submissions' && (
                            <ProblemSubmissions problemId={problemId} />
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default ProblemWorkspaceLeftPanel;