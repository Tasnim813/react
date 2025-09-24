import React, { use, useState } from 'react';
import Container from './Container';
import ToggleBtn from './ToggleBtn';
import CountBox from './CountBox';
import Cart from './Cart';

const IssuesManagment = ({ fetchPromise }) => {

    const [toggleStatus, SetToggleStatus] = useState('All')
    const initialData = use(fetchPromise)
    const [data,setData]=useState(initialData)
    const filterData=toggleStatus=='All'? data: data.filter((element)=>element.status==toggleStatus)
    console.log(filterData,toggleStatus)
   
    return (
        <div>
         
            {/* box */}
            <CountBox data={data}></CountBox>



            <ToggleBtn toggleStatus={toggleStatus} SetToggleStatus={SetToggleStatus}></ToggleBtn>
            <Container>
                {filterData.length===0? <h2>No Data</h2>: <div className='grid grid-cols-3 gap-5'>

                    {
                       filterData.map((issue,ind) => {
                            // console.log(issue)
                            return  <Cart key={ind} data={data} setData={setData} issue={issue}></Cart>
                        })
                    }
                </div>}
            </Container>


        </div>
    );
};

export default IssuesManagment;