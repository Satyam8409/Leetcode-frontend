import ProblemCard from './ProblemCard';

const ProblemList=({problems, solvedProblems})=>{
    return(
        <>
            {/* Problems List */}
            <div id="problems" className="mb-5 flex scroll-mt-24 items-center justify-between">
                <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Coding Challenges
                </h2>
                <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
                    {problems.length} Problems
                </span>
            </div>

            <div className="grid gap-5">
                {problems.map(problem=>(
                    <ProblemCard
                        key={problem._id}
                        problem={problem}
                        isSolved={solvedProblems.some(sp => sp._id === problem._id)}
                    />
                ))}
            </div>
        </>
    )
}

export default ProblemList;