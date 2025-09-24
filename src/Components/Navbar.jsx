import React from 'react';
import Container from './Container';

const Navbar = () => {
    return (
        <div className='bg-purple-300'>
              <Container>
              <div className='flex justify-between items-center  p-5'>
              
     <div>
                <h1 className='font-bold text-white text-2xl'>PH University</h1>
            </div>
            <div className='flex gap-5 text-xl items-center'>
                <p>Home</p>
                <p>Faculty</p>
                <p>Students</p>
                <p>Contact</p>
                <button className='bg-purple-500 p-4 rounded-xl text-white'>+ New Assighnment</button>
            </div>
           
    
    
    
           

        </div>
         </Container>

        </div>
      
    );
};

export default Navbar;