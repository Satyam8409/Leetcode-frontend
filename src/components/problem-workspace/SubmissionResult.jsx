const SubmissionResult=({submitResult})=>{
    return(
        <div className="flex-1 p-4 overflow-y-auto">
            <h3 className="font-semibold mb-4 text-white">Submission Result</h3>

            {submitResult ? (
                <div className={`rounded-xl border p-4 ${submitResult.accepted ? 'border-emerald-400/30 bg-emerald-500/5' : 'border-red-400/30 bg-red-500/5'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className={`text-lg font-bold ${submitResult.accepted ? 'text-emerald-400' : 'text-red-400'}`}>
                            {submitResult.accepted ? '✓ Accepted' : `✕ ${submitResult.error}`}
                        </h4>

                        <span className={`badge border px-3 py-2 ${submitResult.accepted ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-400' : 'border-red-400/30 bg-red-500/10 text-red-400'}`}>
                            {submitResult.accepted ? 'Passed' : 'Failed'}
                        </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-lg border border-white/10 bg-[#171E32] p-3">
                            <p className="text-xs text-slate-400">Test Cases Passed</p>
                            <p className="mt-1 font-semibold text-slate-100">{submitResult.passedTestCases}/{submitResult.totalTestCases}</p>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#171E32] p-3">
                            <p className="text-xs text-slate-400">Runtime</p>
                            <p className="mt-1 font-semibold text-slate-100">{submitResult.runtime} sec</p>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#171E32] p-3">
                            <p className="text-xs text-slate-400">Memory</p>
                            <p className="mt-1 font-semibold text-slate-100">{submitResult.memory} KB</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="rounded-xl border border-white/10 bg-[#1B2238] p-4 text-sm text-slate-400">
                    Click "Submit" to submit your solution for evaluation.
                </div>
            )}
        </div>
    )
}

export default SubmissionResult;