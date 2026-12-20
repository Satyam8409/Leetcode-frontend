import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import Editor from '@monaco-editor/react';
import { useParams } from 'react-router';
import axiosClient from "../utils/axiosClien";
import SubmissionHistory from '../components/SubmissionHistory';
import Navbar from '../components/Navbar';
    
const ProblemPage=()=>{
    const [problem, setProblem] = useState(null);
    const [selectedLanguage, setSelectedLanguage] = useState('javascript');
    const [code, setCode] = useState('');
    const [problemLoading, setProblemLoading] = useState(false);
    const [runLoading, setRunLoading] = useState(false);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [runResult, setRunResult] = useState(null);
    const [submitResult, setSubmitResult] = useState(null);
    const [activeLeftTab, setActiveLeftTab] = useState('description');
    const [activeRightTab, setActiveRightTab] = useState('code');
    const editorRef = useRef(null);
    let {problemId}  = useParams();
    const { handleSubmit } = useForm();

  // Fetch problem data
    useEffect(() => {
        const fetchProblem = async () => {
            setProblemLoading(true);
            try{
                const response = await axiosClient.get(`/problem/problemById/${problemId}`);
                const initialCode = response.data.startCode.find((sc) => {                
                    if (sc.language == "C++" && selectedLanguage == 'cpp')
                        return true;
                    else if (sc.language == "Java" && selectedLanguage == 'java')
                        return true;
                    else if (sc.language == "Javascript" && selectedLanguage == 'javascript')
                        return true;            
                    return false;
                })?.initialCode || 'Hello';

                setProblem(response.data);
                setCode(initialCode);
                setProblemLoading(false);

            }
            catch(error){
                console.error('Error fetching problem:', error);
                setProblemLoading(false);
            }
        };
        fetchProblem();
    },[problemId]);

  // Update code when language changes
    useEffect(() => {
        if(problem){
            const initialCode = problem.startCode.find(sc => sc.language === selectedLanguage)?.initialCode || '';
            setCode(initialCode);
        }
    }, [selectedLanguage, problem]);

    const handleEditorChange = (valueNew) => {
        setCode(valueNew || '');
    };
    const handleEditorDidMount = (editor) => {
        editorRef.current = editor;
    };
    const handleLanguageChange = (language) => {
        setSelectedLanguage(language);
    };

    const handleRun = async () => {
        setRunLoading(true);
        setRunResult(null);
        try {
            const response = await axiosClient.post(`/code/run/${problemId}`, { code, language: selectedLanguage});
            setRunResult(response.data);
            setRunLoading(false);
            setActiveRightTab('testcase');
        } 
        catch (error) {
            console.error('Error running code:', error);
            setRunResult({success: false, error: 'Internal server error'});
            setRunLoading(false);
            setActiveRightTab('testcase');
        }
    };

    const handleSubmitCode = async () => {
        setSubmitLoading(true);
        setSubmitResult(null);
        try {
            const response = await axiosClient.post(`/code/submit/${problemId}`, {code:code,language: selectedLanguage});
            setSubmitResult(response.data);
            setSubmitLoading(false);
            setActiveRightTab('result');
        } 
        catch (error) {
            console.error('Error submitting code:', error);
            setSubmitResult(null);
            setSubmitLoading(false);
            setActiveRightTab('result');
        }
    };

    const getLanguageForMonaco = (lang) => {
        switch (lang) {
            case 'javascript': return 'javascript';
            case 'java': return 'java';
            case 'cpp': return 'cpp';
            default: return 'javascript';
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'easy': return 'text-emerald-400';
            case 'medium': return 'text-amber-400';
            case 'hard': return 'text-red-400';
            default: return 'text-slate-400';
        }
    };

    if (problemLoading && !problem) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-[#0B1020]">
                <span className="loading loading-spinner loading-lg text-violet-500"></span>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-[#0B1020] text-slate-100">

            <Navbar showBackButton={true} />

            {/* Left and Right Workspace */}
            <div className="flex flex-1 min-h-0 flex-col gap-3 p-3 lg:flex-row lg:gap-4 lg:p-4">

                {/* Left Panel */}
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
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 mb-4">
                                        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{problem.title}</h1>
                                        <div className={`badge badge-outline border-white/20 px-3 py-3 text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                                            {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                                        </div>
                                        <div className="badge border border-violet-400/30 bg-violet-500/15 px-3 py-3 text-xs font-medium text-violet-300">{problem.tags}</div>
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
                                                    <h4 className="font-semibold text-sm mb-2 text-violet-300">Example {index + 1}:</h4>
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
                            )}

                            {activeLeftTab === 'editorial' && (
                                <div className="prose prose-invert max-w-none">
                                    <h2 className="text-lg font-bold mb-3 text-white">Editorial</h2>
                                    <div className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                                        {'Editorial is here for the problem'}
                                    </div>
                                </div>
                            )}

                            {activeLeftTab === 'solutions' && (
                                <div>
                                    <h2 className="text-lg font-bold mb-3 text-white">Solutions</h2>
                                    <div className="space-y-4">
                                        {problem.referenceSolution?.map((solution, index) => (
                                            <div key={index} className="border border-white/10 rounded-xl overflow-hidden">
                                                <div className="bg-[#202840] px-4 py-2">
                                                    <h3 className="font-semibold text-sm text-slate-200">{problem?.title} - {solution?.language}</h3>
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
                            )}

                            {activeLeftTab === 'submissions' && (
                                <div>
                                    <h2 className="text-lg font-bold mb-3 text-white">My Submissions</h2>
                                    <div className="text-slate-300">
                                        <SubmissionHistory problemId={problemId}></SubmissionHistory>  
                                    </div>
                                </div>
                            )}
                          </>
                        )}
                    </div>
                </div>

              {/* Right Panel */}
                <div className="flex w-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] shadow-xl shadow-violet-950/20 lg:w-1/2">

                  {/* Right Tabs */}
                    <div className="tabs tabs-bordered shrink-0 border-b border-white/10 bg-[#151B2D]/80 px-3 sm:px-4">
                        <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'code' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('code')}>Code</button>
                        <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'testcase' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('testcase')}>Testcase</button>
                        <button className={`tab h-10 text-xs font-medium transition-colors sm:text-sm ${activeRightTab === 'result' ? 'tab-active !border-b-2 !border-violet-400 !text-violet-300' : '!border-b-2 !border-transparent !text-slate-300 hover:!text-white'}`} onClick={() => setActiveRightTab('result')}>Result</button>
                    </div>

                    {/* Right Content */}
                    <div className="flex-1 flex flex-col min-h-0">

                        {/* CODE */}
                        {activeRightTab === 'code' && (
                            <div className="flex-1 flex flex-col min-h-0">
                                  {/* Language Selector */}
                                  <div className="flex justify-between items-center px-3 py-2 border-b border-white/10 shrink-0 sm:px-4">
                                      <div className="flex gap-1.5">
                                          {
                                          ['javascript', 'java', 'cpp'].map((lang)=>(
                                              <button key={lang} className={`btn btn-xs min-h-8 h-8 border-0 px-3 text-xs font-medium shadow-none ${selectedLanguage === lang ? 'bg-violet-600 text-white hover:bg-violet-500' : 'bg-transparent text-slate-300 hover:bg-white/5 hover:text-white'}`} onClick={()=>handleLanguageChange(lang)}>
                                                  {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JavaScript' : 'Java'}
                                              </button>
                                          ))
                                          }
                                      </div>
                                  </div>
                                        
                                  {/* Monaco Editor */}
                                  <div className="flex-1 min-h-0 p-2 sm:p-3 bg-[#0B1020]">
                                      <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-[#090D16]">
                                          <Editor
                                              height="100%"
                                              language={getLanguageForMonaco(selectedLanguage)}
                                              value={code}
                                              onChange={handleEditorChange}
                                              onMount={handleEditorDidMount}
                                              theme="vs-dark"
                                              options={{
                                                  fontSize: 14,
                                                  minimap: { enabled: false },
                                                  scrollBeyondLastLine: false,
                                                  automaticLayout: true,
                                                  tabSize: 4,
                                                  insertSpaces: true,
                                                  autoIndent: 'full',
                                                  detectIndentation: false,
                                                  formatOnPaste: true,
                                                  formatOnType: true,
                                                  wordWrap: 'on',
                                                  lineNumbers: 'on',
                                                  glyphMargin: false,
                                                  folding: true,
                                                  lineDecorationsWidth: 10,
                                                  lineNumbersMinChars: 3,
                                                  renderLineHighlight: 'line',
                                                  selectOnLineNumbers: true,
                                                  roundedSelection: false,
                                                  readOnly: false,
                                                  cursorStyle: 'line',
                                                  mouseWheelZoom: true,
                                              }}
                                          />
                                      </div>
                                  </div>

                                  {/* Action Buttons */}
                                  <div className="px-3 py-2 border-t border-white/10 flex justify-between items-center shrink-0 sm:px-4">
                                    <div className="flex gap-2">
                                        <button className="btn btn-xs min-h-8 h-8 border border-slate-600 bg-transparent px-3 text-xs text-slate-200 shadow-none hover:border-violet-400 hover:bg-violet-500/10 hover:text-white disabled:opacity-100" onClick={handleRun} disabled={runLoading}>
                                            {runLoading && <span className="loading loading-spinner loading-xs"></span>}
                                            Run
                                        </button>
                                        <button className="btn btn-primary btn-xs min-h-8 h-8 border-0 bg-violet-600 px-3 text-xs text-white shadow-none hover:bg-violet-500 disabled:opacity-100" onClick={handleSubmitCode} disabled={submitLoading}>
                                            {submitLoading && <span className="loading loading-spinner loading-xs"></span>}
                                            Submit
                                        </button>
                                    </div>
                                    <div>
                                        <button className="btn btn-ghost btn-xs min-h-8 h-8 border border-slate-600 px-3 text-xs text-slate-200 shadow-none hover:border-violet-400 hover:bg-violet-500/10 hover:text-white" onClick={() => setActiveRightTab('testcase')}>Console</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TESTCASE */}
                        
                        {/* TESTCASE */}
                        {activeRightTab === 'testcase' && (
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
                                                    <span className={`badge badge-sm border px-2 py-2 text-xs ${tc.status_id == 3 ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-400' : 'border-red-400/30 bg-red-500/10 text-red-400'}`}>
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
                        )}

                        {/* RESULT */}
                        {activeRightTab === 'result' && (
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
                        )}
                    </div>
                </div>
            </div>
        </div>
    );  
};      

export   default ProblemPage;