const CodeTemplates=({register,errors})=>{
    return(
        <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Code Templates</h2>

            <div className="space-y-6">
                {[0, 1, 2].map((index) => (
                    <div key={index} className="space-y-2">
                        <h3 className="font-medium">
                            {index === 0 ? 'C++' : index === 1 ? 'Java' : 'JavaScript'}
                        </h3>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Initial Code</span>
                            </label>
                            <pre className="bg-base-300 p-4 rounded-lg">
                                <textarea {...register(`startCode.${index}.initialCode`)} className="w-full bg-transparent font-mono" rows={6}/>
                                {errors.startCode?.[index]?.initialCode && (
                                    <span className="text-error">{errors.startCode[index].initialCode.message}</span>
                                )}
                            </pre>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Reference Solution</span>
                            </label>
                            <pre className="bg-base-300 p-4 rounded-lg">
                                <textarea {...register(`referenceSolution.${index}.completeCode`)} className="w-full bg-transparent font-mono" rows={6}/>
                                {errors.referenceSolution?.[index]?.completeCode && (
                                    <span className="text-error">{errors.referenceSolution[index].completeCode.message}</span>
                                )}
                            </pre>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CodeTemplates;