import CodeEditor from './CodeEditor';
import TestResults from './TestResults';
import SubmissionResult from './SubmissionResult';

const ProblemWorkspaceRightPanel=({
    activeRightTab,
    setActiveRightTab,
    selectedLanguage,
    handleLanguageChange,
    code,
    handleEditorChange,
    handleEditorDidMount,
    handleRun,
    runLoading,
    handleSubmitCode,
    submitLoading,
    runResult,
    submitResult
})=>{
    return(
        <div className="flex w-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] shadow-xl shadow-violet-950/20 lg:w-1/2">

            {/* Right Tabs */}
            <div className="tabs tabs-bordered shrink-0 border-b border-white/10 bg-[#151B2D]/80 px-3 sm:px-4">
                <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'code' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('code')}>Code</button>

                <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'testcase' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('testcase')}>Testcase</button>

                <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'result' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('result')}>Result</button>
            </div>

            {/* Right Content */}
            <div className="flex-1 flex flex-col min-h-0">

                {activeRightTab === 'code' && (
                    <CodeEditor
                        selectedLanguage={selectedLanguage}
                        handleLanguageChange={handleLanguageChange}
                        code={code}
                        handleEditorChange={handleEditorChange}
                        handleEditorDidMount={handleEditorDidMount}
                        handleRun={handleRun}
                        runLoading={runLoading}
                        handleSubmitCode={handleSubmitCode}
                        submitLoading={submitLoading}
                        setActiveRightTab={setActiveRightTab}
                    />
                )}

                {activeRightTab === 'testcase' && (
                    <TestResults runResult={runResult} />
                )}

                {activeRightTab === 'result' && (
                    <SubmissionResult submitResult={submitResult} />
                )}

            </div>
        </div>
    )
}

export default ProblemWorkspaceRightPanel;