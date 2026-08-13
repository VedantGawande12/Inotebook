import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import noteContext from '../context/notes/noteContext';
import Noteitem from './Noteitem';
import Addnote from './Addnote';
const Notes=(props)=> {
  const context = useContext(noteContext);
  const {notes,getNotes,editNote} = context;
  const navigate = useNavigate();
  useEffect(()=>{
    if(localStorage.getItem('token')){
      getNotes();
    }
    else{
      navigate("/login");
    }
    // eslint-disable-next-line
  },[])
  const updateNote=(currentNote)=>{
   ref.current.click();
   setNote({id:currentNote._id,etitle:currentNote.title,edescription:currentNote.description,etags:currentNote.tags});
  
  }

  const ref = useRef(null);
     const [note,setNote]=useState({id:"",etitle:"",edescription:"",etags:""})
      const handleclick=(e)=>{
          e.preventDefault();
        editNote(note.id,note.etitle,note.edescription,note.etags);
        refClose.current.click();

        props.showalert("Note updated successfully","success") 
      }
      const onchange=(e)=>{
          setNote({...note,[e.target.name]:e.target.value})
      } 
    const refClose = useRef(null);
  return (
    <>
    <Addnote showalert={props.showalert}/>

    <button  ref={ref} type="button" className="btn btn-primary d-none " data-bs-toggle="modal" data-bs-target="#exampleModal">
  Launch demo modal
</button>

<div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Note</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
        <form>
  <div className="container my-3 mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label" >Title</label>
    <input type="text" className="form-control" id="etitle" name="etitle" aria-describedby="emailHelp"onChange={onchange} value={note.etitle} minLength={5} required/>
    </div>
  <div className="mb-3">
    <label htmlFor="edescription" className="form-label" >Description</label>
    <input type="text" className="form-control" id="edescription" name="edescription" onChange={onchange} value={note.edescription} minLength={5} required/>
  </div>
  
    <div className="mb-3">
    <label htmlFor="etags" className="form-label" >Tags</label>
    <input type="text" className="form-control" id="etags" name="etags" onChange={onchange} value={note.etags}/>
  </div>

</form>
    </div>
      </div>
      <div className="modal-footer">
        <button  ref={refClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button disabled={note.etitle.length<5 || note.edescription.length<5} onClick={handleclick} type="button" className="btn btn-primary">Update Note</button>
      </div>
    </div>
  </div>


     <div className="row my-3">
        <h2>YOUR NOTE</h2>
        {notes.length===0 && 'No notes to display'}
      {Array.isArray(notes) && notes.map((note)=>{
  return <Noteitem key={note._id} updateNote={updateNote} note={note} showalert={props.showalert}/>
})}
     </div>
   </>
  )
}

export default Notes

