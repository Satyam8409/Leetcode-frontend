import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router';
import axiosClient from "../utils/axiosClien";
import Navbar from '../components/Navbar';
import ProblemWorkspaceLeftPanel from '../components/problem-workspace/ProblemWorkspaceLeftPanel';
import ProblemWorkspaceRightPanel from '../components/problem-workspace/ProblemWorkspaceRightPanel';

const ProblemWorkspacePage=()=>{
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
    let {problemId} = useParams();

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

                <ProblemWorkspaceLeftPanel
                    problem={problem}
                    problemId={problemId}
                    activeLeftTab={activeLeftTab}
                    setActiveLeftTab={setActiveLeftTab}
                />

                <ProblemWorkspaceRightPanel
                    activeRightTab={activeRightTab}
                    setActiveRightTab={setActiveRightTab}
                    selectedLanguage={selectedLanguage}
                    handleLanguageChange={handleLanguageChange}
                    code={code}
                    handleEditorChange={handleEditorChange}
                    handleEditorDidMount={handleEditorDidMount}
                    handleRun={handleRun}
                    runLoading={runLoading}
                    handleSubmitCode={handleSubmitCode}
                    submitLoading={submitLoading}
                    runResult={runResult}
                    submitResult={submitResult}
                />

            </div>
        </div>
    );
};

export default ProblemWorkspacePage;