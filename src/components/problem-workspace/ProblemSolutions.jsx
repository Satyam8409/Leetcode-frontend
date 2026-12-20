const ProblemSolutions=({problem})=>{
    return(
        <div>
            <h2 className="text-lg font-bold mb-3 text-white">Solutions</h2>

            <div className="space-y-4">
                {problem.referenceSolution?.map((solution, index) => (
                    <div key={index} className="border border-white/10 rounded-xl overflow-hidden">
                        <div className="bg-[#202840] px-4 py-2">
                            <h3 className="font-semibold text-sm text-slate-200">
                                {problem?.title} - {solution?.language}
                            </h3>
                        </div>

                        <div className="p-3 sm:p-4">
                            <pre className="bg-[#090D16] border border-white/10 p-3 rounded-lg text-xs sm:text-sm overflow-x-auto text-slate-200">
                                <code>{solution?.completeCode}</code>
                            </pre>
                        </div>
                    </div>
                )) || <p className="text-slate-400">Solutions will be available after you solve the problem.</p>}
            </div>
        </div>
    )
}

export default ProblemSolutions;