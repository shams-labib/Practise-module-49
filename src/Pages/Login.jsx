import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';

const Login = () => {
    const {SignInUser} = use(AuthContext)

    const handleSubmit = (e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        SignInUser(email, password).then(result => {
            console.log(result)
        }).catch(err => console.log(err))
    }

    return (
        <div className="card bg-base-100 w-full mx-auto mt-10 max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-5xl font-bold">LogIn now!</h1>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input
          name='email' 
          type="email" 
          className="input" 
          placeholder="Email" />
          <label className="label">Password</label>
          <input
          name='password'
           type="password" 
          className="input" 
          placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">LogIn</button>
        </fieldset>
        </form>
      </div>
    </div>
    );
};

export default Login;