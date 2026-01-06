
  import { useState } from "react";
function App() {

       const [title, settitle] = useState("")
       const [detail, setdetail] = useState("")
        const [task, settask] = useState([])

     function formsubmit(e){

         if(title.trim()===""|| detail.trim()===""){
           alert("enter the both input");
           return;
         }


          e.preventDefault();
             let copytask=[...task];
              copytask.push({title,detail})
                settask(copytask)
              settitle("")
              setdetail("")
              
              

           
     } 


  return (
    <div className="h-screen bg-black text-white lg:flex gap-2">

      {/* LEFT SIDE : FORM (form tag SAME rakha hai) */}
      <form className="flex flex-col lg:w-1/2 gap-5 p-6" onSubmit={formsubmit}>
        <input   required  onChange={(e)=>{
              settitle(e.target.value)
              
        }}  value={title}
          className="border-2 px-3 py-2 outline-none text-2xl font-medium bg-transparent text-white"
          type="text"
          placeholder="Enter Your Task Heading"
           />

        <textarea   required onChange={(e)=>{
               setdetail(e.target.value)
               
        }}   value={detail}
          className="border-2 h-[100px] px-2 outline-none text-xl text-gray-300 bg-transparent"
          placeholder="Enter Your Note"
        ></textarea>

        <button
          type="submit"
          className="py-2 px-3 border-2 bg-green-600 text-2xl active:bg-gray-600"
        >
          Add Note
        </button>
      </form>

      {/* RIGHT SIDE : NOTES UI */}
      <div className="lg:w-1/2 h-full lg:border-l-2 p-2">
        <h1 className="text-center text-4xl font-semibold py-2">
          Your Task Notes
        </h1>

        <div className="flex flex-wrap gap-3 overflow-auto">

          {/* NOTE CARD */}
         {task.map((elem,idx)=>{
            return  <div key={idx} className="w-[180px] h-[200px] text-black flex flex-col justify-between px-2 py-1 bg-white rounded">
            <div>
              <h1 className="text-2xl text-center font-bold">
                {elem.title}
              </h1>
              <p className="text-red-900 mt-3">
                {elem.detail}
              </p>
            </div>

            <button  onClick={()=>{
                        let copytask=[...task] 
                        copytask.splice(idx,1)
                         settask(copytask)
                        
                          
                        
                         
            }} className="bg-red-600 py-1 px-2 rounded-full text-white active:scale-95">
              Note Delete
            </button>
          </div>
         })}

       

        </div>
      </div>
    </div>
  );
}

export default App;
