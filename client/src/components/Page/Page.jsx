import React from 'react'
import "./Page.css"
import img from "./Img1.png"
function Page() {
  return (
    <div className='container'>
      <div className='box'>


        <div className='left-sec'>
          <h2 className='text1'>Get Started now</h2>

          <div className='form'>


            <label htmlFor="Name">Name</label>
            <input type="text" placeholder=' Enter Your Name' />

            <label htmlFor="Name">Email</label>
            <input type="text" placeholder='Enter Your Email' />

            <label htmlFor="Password">Password</label>
            <input type="text" placeholder='Enter Your Password' />
              <div className='inline'>

              <input type="checkbox" /> <p>I agree to the <a href="#">terms & policy</a></p>
              </div>
            <button className='btn'>Signup </button>
          </div>
                 <div className='lines'>
                  <hr  className='line'/> <span className='text3'>Or</span> <hr className='line' />
                  </div>
          <div className='btns'>
            <button>Signup With Google</button>
            <button>Signup With Apple</button>
          </div>
        <p className='text2'>Have an Account? <a href="#">Login Now</a></p>
        </div>

        <div className='right-sec'>

          <img src={img} alt="registration-img" className='img' />
        </div>

      </div>
    </div>
  )
}

export default Page
