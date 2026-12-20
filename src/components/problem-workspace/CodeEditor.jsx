import Editor from '@monaco-editor/react';

const CodeEditor=({
    selectedLanguage,
    handleLanguageChange,
    code,
    handleEditorChange,
    handleEditorDidMount,
    handleRun,
    runLoading,
    handleSubmitCode,
    submitLoading,
    setActiveRightTab
})=>{

    const getLanguageForMonaco=(lang)=>{
        switch (lang) {
            case 'javascript': return 'javascript';
            case 'java': return 'java';
            case 'cpp': return 'cpp';
            default: return 'javascript';
        }
    };

    return(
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
                    <button className="btn btn-ghost btn-xs min-h-8 h-8 border border-slate-600 px-3 text-xs text-slate-200 shadow-none hover:border-violet-400 hover:bg-violet-500/10 hover:text-white" onClick={() => setActiveRightTab('testcase')}>
                        Console
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CodeEditor;