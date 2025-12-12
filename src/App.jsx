import React, { useEffect, useState } from "react";

import { Link, Routes, Route } from "react-router-dom";

function App() {  
  const [ data, setData ] = useState(() => {
    const savedData = localStorage.getItem("userData");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [ show, setShow ] = useState(false);
  const [ model, setModel ] = useState("");

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(data));
  }, [data]);


const handleUpdate = (index, updatedItem) => {
  const updatedData = [...data];
  updatedData[index] = updatedItem;
  setData(updatedData);  
};

const handleDelete = (index) => {
  const filter = data.filter((_, i) => i !== index);
  setData(filter);
};

  function Create() {

    const [ name, setName ] = useState("");
    const [ email, setEmail ] = useState("");
    const [ para, setPara ] = useState("");
 
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    const handleSubmit = (e) => {
      e.preventDefault();

      if ( !emailRegex.test(email)) {
        alert("!enter correct email address...");
        return;
      }
    
        const newData = { name, email, para};
        setData([...data, newData ]);

        setModel(`
          <b>Name:</b> ${name} <br>
          <b>Email:</b> ${email} <br>
          <b>Para:</b> ${para} <br><br>
          <b>added successfully in task</b> `);
        setShow(true);

        setTimeout(() => {
          setShow(false);
        }, 3000);

        setName("");
        setEmail("");
        setPara("");

    }
    return (
      <div className="flex justify-center mt-[30px]">


        <form onSubmit={handleSubmit} className="flex flex-col w-[400px] gap-[10px] text-center">
          <label htmlFor="userName"><b>Name:</b></label>
        <input
         type="text" 
         value={name}
         placeholder="Enter your name..."
         onChange={(e) => setName(e.target.value)}
         required
         className="border-none outline-none rounded-[5px] border-b border-black"
         />

         <label htmlFor="email"><b>Email:</b></label>
        <input 
        type="email" 
        value={email}
        placeholder="Enter your email..."
        onChange={(e) => setEmail(e.target.value)}
        required
        className="border-none outline-none rounded-[5px] border-b border-black"
        />

        <label htmlFor="para"><b>Write a summary:</b></label>
         <textarea
         type="text"
          value={para}
          placeholder="Write something about you..."
          onChange={(e) => setPara(e.target.value)}
          required
          className="border-none outline-none border-b border-black rounded-[5px]"
           />

           <div className="flex justify-center text-center">
              <button type="submit" className="text-center flex justify-self-center bg-orange-100 p-2 rounded-lg">Submit</button>
           </div>
        </form>

      </div>
    )
  }

  function Read() {
    return (
      <div className="text-center">
          <h4 className="text-[1em] font-bold mt-5">Stored data:</h4>

          {data.length === 0 && <p>Not found anything.</p>}

        <div className="max-h-[270px] overflow-y-auto p-[10px] flex flex-col items-center gap-[10px]">
          {data.map((item, index) => (
            <div
            key={index}
            className="bg-[#fcf2e5ff] w-[300px] p-[10px] rounded-[5px] shadow-[5px_10px_10px_rgba(0,0,0,0.15)]"
            >
             <p><strong>Name</strong>: {item.name}</p>
             <p><strong>Email</strong>: {item.email}</p>
             <p><strong>Para</strong>: {item.para}</p>
            </div>
          ))}
         </div>
        </div>
    )
  }

  function Update() {
    const [editIndex, setEditIndex] = useState(null);
    const [editName, setEditName] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editPara, setEditPara] = useState("");

  const startEdit = (index) => {
    setEditIndex(index);
    setEditName(data[index].name);
    setEditEmail(data[index].email);
    setEditPara(data[index].para);
  };

  const saveUpdate = (index) => {
    const updatedItem = { 
      name: editName, 
      email: editEmail, 
      para: editPara,
    };

    handleUpdate(index, updatedItem);
    setEditIndex(null);
  };

  return (
    <div className="mt-[20px] text-center">
      <h4 className="text-[1em] font-bold">Update Records</h4>

      {data.length === 0 && <p>No data found</p>}

      <div
       className="max-h-[270px] overflow-y-auto p-[10px] flex flex-col items-center gap-[10px]"
       >
        {data.map((item, index) => (
          <div
           key={index}
           className="bg-[#fcf2e5ff] w-[300px] p-[10px] rounded-[5px] shadow-[5px_10px_10px_rgba(0,0,0,0.15)]"
           >

            {editIndex === index ? (
            
              <>
                <input 
                  value={editName} 
                  onChange={(e)=>setEditName(e.target.value)}
                  className="w-full my-[5px]"
                />
                <input 
                  value={editEmail} 
                  onChange={(e)=>setEditEmail(e.target.value)}
                  className="w-full my-[5px]"
                />
                <textarea 
                  value={editPara} 
                  onChange={(e)=>setEditPara(e.target.value)}
                  className="w-full my-[5px]"
                />

                <button onClick={()=>saveUpdate(index)}
                 className="bg-[#edd3b1ff] border-none rounded-[10px] w-[70px] h-[25px]"
                >Save</button>
                <button onClick={()=>setEditIndex(null)} className="ml-[10px] bg-[#edd3b1ff] border-none rounded-[10px] w-[70px] h-[25px]"
                >Cancel</button>
              </>
            ) : (
              <>
                <p><b>Name:</b> {item.name}</p>
                <p><b>Email:</b> {item.email}</p>
                <p><b>Para:</b> {item.para}</p>

                <button onClick={()=>startEdit(index)}
                className="bg-[#edd3b1ff] border-none rounded-[10px] w-[70px] h-[25px]"
                >Update</button>
              </>
            )}

          </div>
        ))}
      </div>
    </div>
  );
  }

  function Delete () {
    return (
      <div>
        <h4 className="text-[1em] font-bold mt-3 mb-3">Delete Records</h4>

        {data.length===0 && <p>No Data Found.</p>}

      <div className="overflow-y-auto max-h-[270px] flex flex-col items-center gap-[10px]">
        {data.map((item,i)=>(
          <div key={i}
          className="bg-[#fcf2e5ff] w-[300px] p-[10px] rounded-[5px] shadow-[5px_10px_10px_rgba(0,0,0,0.15)]"
           >
            <p><b>Name:</b> {item.name}</p>
            <p><b>Email:</b> {item.email}</p>
            <p><b>Para:</b> {item.para}</p>

            <button 
              onClick={()=>handleDelete(i)}
              className="bg-[#edd3b1ff] border-none rounded-[10px] w-[70px] h-[25px]"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      </div>
    );
  }


  return (
    <>

     {show && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-[9999] flex justify-center items-center">
          <div className="bg-red-100 p-[20px] rounded-[10px] shadow-[0_0_15px_rgba(0,0,0,0.3)] w-[300px] text-center text-[14px] whitespace-pre-line">
            <div dangerouslySetInnerHTML={{__html: model}} />
          </div>
        </div>
      )}

    <div className="flex justify-center h-[450px] mt-10">
      <div className="text-center w-[550px] bg-white rounded-[30px] shadow-[0_0_20px_rgba(0,0,0,0.15)] relative">
        <div>
          <h1 className="text-[2em] font-bold">CRUD</h1>
          <p className="text-[1em]">Store your name mail id and something about you.</p>
        </div>
        <div className="p-[10px]">
             <nav>
              <div className="flex justify-around">
                 <Link to="/" className="no-underline bg-[#FFF7ED] rounded-[5px] w-[100px] h-[25px] flex justify-center items-center">Create</Link> {" "}
                 <Link to="/read" className="no-underline bg-[#FFF7ED] rounded-[5px] w-[100px] h-[25px] flex justify-center items-center">Read</Link> {" "}
                 <Link to="/update" className="no-underline bg-[#FFF7ED] rounded-[5px] w-[100px] h-[25px] flex justify-center items-center">Update</Link> {" "}
                 <Link to="/delete" className="no-underline bg-[#FFF7ED] rounded-[5px] w-[100px] h-[25px] flex justify-center items-center">Delete</Link>
              </div>

             </nav>
   
             <Routes>
               <Route path="/" element={<Create />} />
               <Route path="/read" element={<Read />} />
               <Route path="/update" element={<Update />} />
               <Route path="/delete" element={<Delete />} />
             </Routes>
        </div>
      </div>
    </div>
    </>
  )
}

export default App;