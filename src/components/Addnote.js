
import React, { useContext,useState } from 'react';
import noteContext from '../context/notes/noteContext';
const Addnote = (props) => {
     const context = useContext(noteContext);
      const {addNote} = context;
        const [note,setNote]=useState({title:"",description:"",tags:"default"})
    const handleclick=(e)=>{
        e.preventDefault();
        addNote(note.title,note.description,note.tags);
        setNote({title:"",description:"",tags:""})
        props.showalert("Note added successfully","success")
    }
    const onchange=(e)=>{
        setNote({...note,[e.target.name]:e.target.value})
    } 
  return (
    <div>
        <h1>ADD THE NOTE</h1>
      <form>
  <div className="container my-3 mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Title</label>
    <input type="text" className="form-control" id="title" name="title" aria-describedby="emailHelp" onChange={onchange} minLength={5} required value={note.title}/>
    </div>
  <div className="mb-3">
    <label htmlFor="description" className="form-label">Description</label>
    <input type="text" className="form-control" id="description" name="description" onChange={onchange} minLength={5} required value={note.description}/>
  </div>
  
    <div className="mb-3">
    <label htmlFor="tags" className="form-label">Tags</label>
    <input type="text" className="form-control" id="tags" name="tags" onChange={onchange} value={note.tags}/>
  </div>

  <button disabled={note.title.length<5 || note.description.length<5} type="submit" className="btn btn-primary" onClick={handleclick}>Add note</button>
</form>
    </div>
  )
}

export default Addnote
