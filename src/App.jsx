import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setindex] = useState(1);

  let getData = async () => {
    // console.log('Data Fetched...');
    let response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`);
    setUserData(response.data);

    console.log(userData);
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = "No Image Found";

  if (userData.length > 0) {
    printUserData = userData.map(function (elems, idx) {
      return (
        <div className="mai-wrapper">
          <div className="img-wrapper [&>img]:w-56 [&>img]:h-56 flex overflow-hidden">
            <img
              className="rounded h-full w-full"
              src={elems.download_url}
              alt="img Here"
            />
          </div>
          <div className="text-white capitalize text-center pt-3 mb-4">
            {elems.author}
          </div>
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen">
      <div className="main-btn-wrapper">
                 
        {/* <button 
      onClick={getData}
      className='bg-green-600 px-6 py-3 text-lg rounded active:scale-75'>Get Data</button> */}
      </div>

      <div className="image-wrapper container m-44">
<h1 className="flex text-center justify-center align-middle mb-10 fixed text-6xl pe-4">{index}</h1>
        <div className="flex">
         
          <h3 className="flex justify-center align-middle flex-wrap gap-3 [& > *]:rounded">
            {printUserData}
          </h3>
          {/* <img src="{userData.download_url}" alt="" /> */}
        </div>
        <div className="flex m-5 text-center justify-center gap-5">
          <button className="bg-amber-600 text-black rounded px-4 py-2 cursor-pointer active:scale-50" onClick={() =>{
            console.log('Prev Button Clicked');
            if(index>1){
              setindex(index-1);
              
            }
          }}>
            
            Prev
          </button>
          <button onClick={() =>{
console.log('Next Button Clicked');
setindex(index+1);
          }} className="bg-amber-600 text-black rounded px-4 py-2 cursor-pointer active:scale-50">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
