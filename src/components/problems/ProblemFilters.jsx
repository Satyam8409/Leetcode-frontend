const ProblemFilters=({filters, setFilters})=>{
    return(
        <div className="mb-10 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] p-4 shadow-xl shadow-violet-950/20 sm:p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                {/* Status Filter */}
                <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
                    <option value="all">All Problems</option>
                    <option value="solved">Solved Problems</option>
                </select>

                {/* Difficulty */}
                <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.difficulty} onChange={(e) => setFilters({...filters, difficulty: e.target.value})}>
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>

                {/* Tags */}
                <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.tag} onChange={(e) => setFilters({...filters, tag: e.target.value})}>
                    <option value="all">All Tags</option>
                    <option value="array">Array</option>
                    <option value="linkedList">Linked List</option>
                    <option value="graph">Graph</option>
                    <option value="dp">DP</option>
                </select>

            </div>
        </div>
    )
}

export default ProblemFilters;