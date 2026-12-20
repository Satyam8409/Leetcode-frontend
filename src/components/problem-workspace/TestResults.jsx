const TestResults=({runResult})=>{
    return(
        <div className="flex-1 p-3 overflow-y-auto">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-sm text-white">Test Results</h3>

                {runResult && (
                    <span className={`badge badge-sm border px-2 py-2 ${runResult.success ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-400' : 'border-red-400/30 bg-red-500/10 text-red-400'}`}>
                        {runResult.success ? 'Execution Successful' : 'Execution Failed'}
                    </span>
                )}
            </div>

            {runResult ? (
                <div className="space-y-3">
                    {runResult.success && (
                        <div className="flex flex-wrap gap-3 rounded-lg border border-emerald-400/20 bg-emerald-500/5 px-3 py-2 text-xs">
                            <p className="text-emerald-300">Runtime: {runResult.runtime+" sec"}</p>
                            <p className="text-emerald-300">Memory: {runResult.memory+" KB"}</p>
                        </div>
                    )}

                    {!runResult.success && runResult.error && (
                        <div className="rounded-lg border border-red-400/30 bg-red-500/5 p-2 text-xs text-red-300">
                            {runResult.error}
                        </div>
                    )}

                    {runResult.testCases?.map((tc, i) => (
                        <div key={i} className="overflow-hidden rounded-lg border border-white/10 bg-[#1B2238]">
                            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                                <h4 className="text-xs font-semibold text-slate-200">Test Case {i + 1}</h4>

                                <span className={`badge badge-sm border px-2 py-2 text-xs ${tc.status_id == 3 ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-400' : 'border-red-400/30 bg-red-400/10 text-red-400'}`}>
                                    {tc.status_id == 3 ? '✓ Passed' : '✕ Failed'}
                                </span>
                            </div>

                            <div className="space-y-2 p-3 text-xs">
                                <div>
                                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Input</p>
                                    <pre className="w-[30%] min-w-[120px] overflow-x-auto rounded-md bg-[#090D16] px-3 py-2 font-mono text-slate-200">{tc.stdin}</pre>
                                </div>

                                <div>
                                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Expected Output</p>
                                    <pre className="w-[30%] min-w-[120px] overflow-x-auto rounded-md bg-[#090D16] px-3 py-2 font-mono text-slate-200">{tc.expected_output}</pre>
                                </div>

                                <div>
                                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Your Output</p>
                                    <pre className="w-[30%] min-w-[120px] overflow-x-auto rounded-md bg-[#090D16] px-3 py-2 font-mono text-slate-200">{tc.stdout || 'No output'}</pre>
                                </div>
                            </div>
                        </div>
                    ))}

                    {!runResult.testCases && !runResult.error && (
                        <div className="rounded-lg border border-white/10 bg-[#1B2238] p-3 text-xs text-slate-400">
                            No test case details available.
                        </div>
                    )}
                </div>
            ) : (
                <div className="rounded-lg border border-white/10 bg-[#1B2238] p-3 text-xs text-slate-400">
                    Click "Run" to test your code with the example test cases.
                </div>
            )}
        </div>
    )
}

export default TestResults;