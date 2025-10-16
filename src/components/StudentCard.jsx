import { useState } from "react";

export default function StudentCard({ student, onEdit, onDelete }){
    const [edit, setEdit] = useState(false);
    const [draft, setDraft] = useState(student);

    const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload
    onEdit(draft);      // send updated student back to parent
    setEdit(false);     // close edit form
  };

    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            {!edit?(
              <div className= "flex justify-between"> 
                <div>
                    <h3 className ="text-lg font-semibold">{student.name}</h3>
                    <p className ="text-slate-600 text-sm">{student.email}</p>                  
                    <p className="text-slate-600 text-sm">Age:{student.age}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={()=> setEdit(true)} className="border px-3 py-1 rounded-lg text-sm">Edit</button>
                    <button onClick={()=> onDelete(student._id)} className="bg-red-600 text-white px-3 py-1">Delete</button>
                </div>
              </div>
              
            ):(
                <form onSubmit={handleSubmit}>
                    <input 
                    className="border rounded-lg px-3 py-1 w-full"
                    value={draft.name}
                    onChange ={e=> setDraft({...draft, name:e.target.value})}
                    />

                    <input 
                    className="border rounded-lg px-3 py-1 w-full"
                    value={draft.email}
                    onChange ={e=> setDraft({...draft, email:e.target.value})}
                    />

                    <input 
                    className="border rounded-lg px-3 py-1 w-full"
                    value={draft.age}
                    onChange ={e=> setDraft({...draft, age:Number(e.target.value)})}
                    />

                    <div classNmae="gap-2 mt-2">
                        <button className="bg-green-600 text-black px-3 py-1 rounded-lg text-sm">Save</button>
                        <button className="bg-white-600 border text-black px-3 py-1 rounded-lg text-sm" type="button" onClick={()=> setEdit(false)}>Cancel</button>
                    </div>
                </form>

            )}
        </div>
    )
}