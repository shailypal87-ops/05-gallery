import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const[index,setIndex]=useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`
    );

    setUserData(response.data);
  };
  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h1 className='text-white text-xs absolute top-1/2 left-1/2 transform-translate-x-1/2-translate-y-1/2'>Loading......</h1>;

  if (userData.length > 0) {
    printUserData = userData.map((elem, index) => {
      return (
        <div key={index}>
          <img
            src={elem.download_url}
            alt={elem.author}
            className="w-52 h-40 object-cover rounded"
          />
          <h2>{elem.author}</h2>
        </div>
      );
    });
  }

  return (
    <div className="min-h-screen overflow-auto bg-black   p-5">
      

      <div className="mt-5 flex flex-wrap text-white gap-4">
        {printUserData}
      </div>
      <div className='flex justify-center p-4 gap-10 items-center '>
        <button className='bg-amber-400 active:scale-95  p-3 rounded'
        onClick={()=>{
          if(index>1){
        setIndex(index-1)
      setUserData([])}}}
         >Previous</button>
          <button className='bg-amber-400 active:scale-95 p-3  rounded'
          onClick={()=>{
        setUserData([])
        setIndex(index+1)}}>Next</button>
      
      </div>
    </div>
  );
};

export default App;