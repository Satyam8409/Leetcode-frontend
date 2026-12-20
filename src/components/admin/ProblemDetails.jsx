const ProblemDetails=({register, errors})=>{
    return(
        <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">

                <div className="form-control">
                    <label className="label"><span className="label-text">Title</span></label>
                    <input {...register('title')} className={`input input-bordered ${errors.title && 'input-error'}`}/>
                    {errors.title && (<span className="text-error">{errors.title.message}</span>)}
                </div>

                <div className="form-control">
                    <label className="label"><span className="label-text">Description</span></label>
                    <textarea {...register('description')} className={`textarea textarea-bordered h-32 ${errors.description && 'textarea-error'}`}/>
                    {errors.description && (<span className="text-error">{errors.description.message}</span>)}
                </div>

                <div className="flex gap-4">
                    <div className="form-control w-1/2">
                        <label className="label"><span className="label-text">Difficulty</span></label>
                        <select {...register('difficulty')} className={`select select-bordered ${errors.difficulty && 'select-error'}`}>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                    </div>

                    <div className="form-control w-1/2">
                        <label className="label"><span className="label-text">Tag</span></label>
                        <select {...register('tags')} className={`select select-bordered ${errors.tags && 'select-error'}`}>
                            <option value="array">Array</option>
                            <option value="linkedList">Linked List</option>
                            <option value="graph">Graph</option>
                            <option value="dp">DP</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProblemDetails;