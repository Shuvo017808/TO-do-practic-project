
function Formdata ({value,handledelete,handleToggle}){
    return(
        
     <div className="flex flex-col gap-4 mt-4 border-2 border-gray-300 p-4">
        { value.length ===0? <p>"No items to display"</p>:
            value.map((item)=>
                (
                    <>  
                    <ul key={item.id} className="flex border-2 border-red-300 p-4 justify-between">
                        <li className="flex justify-between p-4">{item.text}</li>
                      <button onClick={()=> handleToggle(item.id)} className="bg-blue-500 text-white p-2 rounded">
                            {item.completed ? "Mark as Incomplete" : "Mark as Complete"}
                         </button>
                        <button onClick={()=> handledelete(item.id)} className="bg-red-500 text-white p-2 rounded">
                            Delete
                         </button>
                    </ul>
                 
                    </>
                )
            )
        }
        
     </div>
        
    
    )
}

export default Formdata
// function Formdata({ value, handledelete }) {
//   return (
//     <div>
//       {value.map((item) => (
//         <ul key={item.id}>
//           <li>{item.text}</li>
//           <button onClick={() => handledelete(item.id)}>
//             Delete
//           </button>
//         </ul>
//       ))}
//     </div>
//   );
// }

// export default Formdata;