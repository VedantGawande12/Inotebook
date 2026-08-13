import React from "react";

const Alert = (props) => {
  

  const capitalise = (word) => {
    const first = word.charAt(0).toUpperCase();
    const remaining = word.slice(1);
    return first + remaining;
  };
  return (
    <div style={{height:'50px'}}> 
     {props.message && (
  <div className={`alert alert-${props.message.type} alert-dismissible fade show text-end m-0 p-2`} role="alert">
    <strong>{capitalise(props.message.type)}</strong> {props.message.msg}
  </div>
)}
      </div> 
  );
};

export default Alert;
