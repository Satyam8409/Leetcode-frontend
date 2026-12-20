const ProblemDescription=({problem})=>{

    const getDifficultyColor=(difficulty)=>{
        switch (difficulty) {
            case 'easy': return 'text-emerald-400';
            case 'medium': return 'text-amber-400';
            case 'hard': return 'text-red-400';
            default: return 'text-slate-400';
        }
    };

    return(
        <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{problem.title}</h1>

                <div className={`badge badge-outline border-white/20 px-3 py-3 text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                </div>

                <div className="badge border border-violet-400/30 bg-violet-500/15 px-3 py-3 text-xs font-medium text-violet-300">
                    {problem.tags}
                </div>
            </div>

            <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                    {problem.description}
                </div>
            </div>

            <div className="mt-5">
                <h3 className="text-base font-semibold mb-3 text-white">Examples:</h3>

                <div className="space-y-3">
                    {problem.visibleTestCases.map((example, index) => (
                        <div key={index} className="border border-violet-400/25 border-l-4 border-l-violet-500 bg-[#1B2238]/90 p-3 sm:p-4 rounded-xl">
                            <h4 className="font-semibold text-sm mb-2 text-violet-300">
                                Example {index + 1}:
                            </h4>

                            <div className="space-y-2 text-xs sm:text-sm font-mono text-slate-300">
                                <div><strong className="text-slate-100">Input:</strong> {example.input}</div>
                                <div><strong className="text-slate-100">Output:</strong> {example.output}</div>
                                <div><strong className="text-slate-100">Explanation:</strong> {example.explanation}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ProblemDescription;