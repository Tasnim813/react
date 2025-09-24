import React from 'react';
import Container from './Container';

const CountBox = ({data}) => {
    // console.log(data)
    const PendingData=data.filter((element)=> element.status=='Pending')
    const SubmittedData=data.filter((element)=> element.status=='Submitted')
    const ReviewedData=data.filter((element)=> element.status=='Reviewed')
    // console.log({PendingData,SubmittedData,ReviewedData})
    return (
        <div>
<Container>
           
  <div className='grid grid-cols-3 mt-10 gap-5'>
  <div className='bg-gray-500 h-[200px]  rounded-xl flex justify-center items-center text-center text-3xl '>
<div>
      <h1 className='text-white font-bold '>Pending</h1>
 
    <h1 className='text-white font-bold '>{PendingData.length}</h1>

</div>
  </div>
  <div className='bg-purple-500 h-[200px]  rounded-xl flex justify-center items-center text-center text-3xl'>
<div>
      <h1 className='text-white font-bold '>Submitted</h1>
 
    <h1 className='text-white font-bold '>{SubmittedData.length}</h1>

</div>
  </div>
  <div className='bg-green-400 h-[200px]  rounded-xl flex justify-center items-center text-center text-3xl'>
<div>
      <h1 className='text-white font-bold '>Reviewed</h1>
 
    <h1 className='text-white font-bold '>{ReviewedData.length}</h1>

</div>
  </div>
 

</div>



          </Container>
            
        </div>
    );
};

export default CountBox;