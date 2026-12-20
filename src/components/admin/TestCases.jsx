import { useFieldArray } from 'react-hook-form';

const TestCases=({register, control,errors})=>{
    const {fields:visibleFields, append:appendVisible, remove:removeVisible}=useFieldArray({control, name: 'visibleTestCases'});
    const {fields:hiddenFields, append:appendHidden, remove:removeHidden}=useFieldArray({control, name: 'hiddenTestCases'});

    return(
        <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Test Cases</h2>

            {/* Visible Test Cases */}
            <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                    <h3 className="font-medium">Visible Test Cases</h3>
                    <button type="button" onClick={()=>appendVisible({ input: '', output: '', explanation: '' })} className="btn btn-sm btn-primary">Add Visible Case</button>
                </div>

                {errors.visibleTestCases?.message && (
                    <span className="text-error">{errors.visibleTestCases.message}</span>
                )}

                {visibleFields.map((field, index) => (
                    <div key={field.id} className="border p-4 rounded-lg space-y-2">
                        <div className="flex justify-end">
                            <button type="button" onClick={()=>removeVisible(index)} className="btn btn-xs btn-error">Remove</button>
                        </div>

                        <input {...register(`visibleTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full"/>
                        {errors.visibleTestCases?.[index]?.input && <span className="text-error">{errors.visibleTestCases[index].input.message}</span>}

                        <input {...register(`visibleTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full"/>
                        {errors.visibleTestCases?.[index]?.output && <span className="text-error">{errors.visibleTestCases[index].output.message}</span>}

                        <textarea {...register(`visibleTestCases.${index}.explanation`)} placeholder="Explanation" className="textarea textarea-bordered w-full"/>
                        {errors.visibleTestCases?.[index]?.explanation && <span className="text-error">{errors.visibleTestCases[index].explanation.message}</span>}
                    </div>
                ))}
            </div>

            {/* Hidden Test Cases */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-medium">Hidden Test Cases</h3>
                    <button type="button" onClick={() => appendHidden({ input: '', output: '' })} className="btn btn-sm btn-primary">Add Hidden Case</button>
                </div>

                {errors.hiddenTestCases?.message && (
                    <span className="text-error">{errors.hiddenTestCases.message}</span>
                )}

                {hiddenFields.map((field, index) => (
                    <div key={field.id} className="border p-4 rounded-lg space-y-2">
                        <div className="flex justify-end">
                            <button type="button" onClick={() => removeHidden(index)} className="btn btn-xs btn-error">Remove</button>
                        </div>

                        <input {...register(`hiddenTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full"/>
                        {errors.hiddenTestCases?.[index]?.input && <span className="text-error">{errors.hiddenTestCases[index].input.message}</span>}

                        <input {...register(`hiddenTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full"/>
                        {errors.hiddenTestCases?.[index]?.output && <span className="text-error">{errors.hiddenTestCases[index].output.message}</span>}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TestCases;