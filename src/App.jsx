import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  let getData = async () =>{
    // console.log('Data Fetched...');
    let response = await axios.get('https://picsum.photos/v2/list?page=2&limit=30');
      setUserData(response.data);

      console.log(userData);    
  }

  let printUserData = 'No Image Found';

  if (userData.length > 0){
    printUserData = userData.map(function(elems, idx){
      return <div className="mai-wrapper">
        <div className="img-wrapper [&>img]:w-56 [&>img]:h-56 flex overflow-hidden">
        <img className='rounded h-full w-full' src={elems.download_url} alt="img Here" />
      </div>
      <div className="text-white capitalize text-center pt-3 mb-4">{elems.author}</div>
      </div>
      
    })
  }


  return (
    <div className='bg-black h-screen'>
      <div className="main-btn-wrapper">
        <button 
      onClick={getData}
      className='bg-green-600 px-6 py-3 text-lg rounded active:scale-75'>Get Data</button>
      </div>

      <div className="image-wrapper container m-44">
        <div className="flex">
          <h3 className='flex justify-center align-middle flex-wrap gap-3 [& > *]:rounded'>{printUserData}</h3>
            {/* <img src="{userData.download_url}" alt="" /> */}
        </div>
      </div>
      
    </div>
  )
}

export default App
