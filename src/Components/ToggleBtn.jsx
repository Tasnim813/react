import React from 'react';
import Container from './Container';

const ToggleBtn = ({SetToggleStatus,toggleStatus}) => {
    const btns=['All','Pending','Submitted','Reviewed']
    // console.log(btns)
    return (
        <div>
      <Container>    

    <div className='text-right mt-10 mb-10 '>
        {
            btns.map((btn,ind)=> <button key={ind}
  onClick={()=>SetToggleStatus(btn)}
  className={` ${ind===0 && 'rounded-l-md'} ${ind===btns.length -1 && 'rounded-r-md'} toggle-btn   ${toggleStatus===btn && '!bg-purple-500 !text-white'}`}>{btn}</button>)
        }
  
  
</div>
 </Container>  

   
  

            
        </div>
    );
};

export default ToggleBtn;