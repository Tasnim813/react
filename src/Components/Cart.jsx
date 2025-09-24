import React from 'react';

const Cart = ({issue,data,setData}) => {
    // console.log(issue.ticketId)
 const handleclick=()=>{
    console.log("cart")
    // setData([])
       const currentData=data.find((elem)=>elem.ticketId===issue.ticketId)
       if(currentData.status=='Pending'){
        currentData.status="Submitted"
       }
       else if(currentData.status=='Submitted'){
        currentData.status="Reviewed"
       }
       const restData=data.filter((elem)=>elem.ticketId!==issue.ticketId)
   console.log({currentData,restData})
   setData([currentData,...restData])

 }

 
 
    return (
        <div className='mb-10'>
            <div className='shadow-md bg-slate-300 rounded-lg cursor-pointer p-5 h-full' onClick={handleclick} >

                <div>
                    <img src={issue.userImg} className='w-[50px] h-[50px] rounded-full ' alt="" />
                    <p className='font-semibold'>{issue.requestedBy}</p>
                </div>
                <div className='flex
                     justify-between'>
                    <h1 className='text-[22px] font-bold'>{issue.subject}</h1>
                    <div >
                        <span className={`font-semibold py-1 px-2 shadow-md mr-2 ${issue.priority == 'High' ? 'bg-red-100 text-red-500' : issue.priority == 'Medium' ? 'text-yellow-500 bg-yellow-100' : "text-green-500 bg-green-100"}`}>{issue.priority}</span>
                        <span className={`font-semibold py-1 px-2 shadow-md  ${issue.status == 'Pending' ? 'bg-red-100 text-red-500' : issue.status == 'Submitted' ? 'text-yellow-500 bg-yellow-100' : "text-green-500 bg-green-100"}`}>{issue.status}</span>

                    </div>

                </div>
                <p className='text-slate-700'>{issue.description}</p>


            </div>
        </div>
    );
};

export default Cart;