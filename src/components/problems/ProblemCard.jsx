import { NavLink } from 'react-router';

const ProblemCard=({problem, isSolved})=>{
    return(
        <div className="card rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-xl hover:shadow-violet-950/30">
            <div className="card-body p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="card-title min-w-0 text-lg font-semibold text-slate-100 sm:text-xl">
                        <NavLink to={`/problem/${problem._id}`} className="transition-colors duration-200 hover:text-violet-400">
                            {problem.title}
                        </NavLink>
                    </h2>

                    {isSolved && (
                        <div className="badge badge-success shrink-0 gap-2 border border-emerald-400/40 px-3 py-3 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 010-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Solved
                        </div>
                    )}
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                    <div className={`badge ${getDifficultyBadgeColor(problem.difficulty)} px-3 py-3 font-medium`}>
                        {problem.difficulty}
                    </div>
                    <div className="badge badge-info border border-sky-400/30 px-3 py-3 font-medium">
                        {problem.tags}
                    </div>
                </div>
            </div>
        </div>
    )
}

const getDifficultyBadgeColor=(difficulty)=>{
    switch(difficulty.toLowerCase()){
        case 'easy': return 'badge-success';
        case 'medium': return 'badge-warning';
        case 'hard': return 'badge-error';
        default: return 'badge-neutral';
    }
};

export default ProblemCard;