import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';

const Home = () => {

const info = use(AuthContext);
console.log(info)

    return (
        <div>
          <h1>Home</h1>  
        </div>
    );
};

export default Home;       