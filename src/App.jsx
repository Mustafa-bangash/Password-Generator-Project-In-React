import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { useCallback } from 'react';

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [isChars, setIsChars] = useState(false);
  const [password, setPassword] = useState("");
   const passwordGenerator = useCallback(()=>{
      let pass = "";
      let str = "ABCDEFGHIJKLMNOPQRSTUVwxyZabcdefghijklmnopqrstuvwxyz"
      if(numAllowed) str += '0123456789'
      if(isChars) str += '!@#%^&*()_+~$'

      for(let i=1; i<=length; i++){
        let char = Math.floor(Math.random() * str.length +1)
        pass += str.charAt(char)
      }
      setPassword(pass)
   }, 
   [length, numAllowed, isChars, setPassword
   ])
   const passRef = useRef(null);
    const copyPassToClip = useCallback(()=>{
      passRef.current?.select()
      passRef.current?.setSelectionRange(0,3)
      window.navigator.clipboard.writeText(password);
    },[password])
   useEffect(()=>{
    passwordGenerator()
   },[length,numAllowed,isChars,passwordGenerator])
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-5 my-8 
     bg-gray-700'>
      <h2 className='text-white text-center mb-3 font-bold'>Password generator</h2>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" value={password} 
        className='outline-none bg-amber-50 text-black w-full py-2 px-3' 
        placeholder='password'
ref={passRef}
        readOnly/>
        <button onClick={copyPassToClip} className='outline-none cursor-pointer text-white px-3 py-0.5 shrink-0 bg-blue-700'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input 
          type="range" 
          min={6} 
          max={100}
          value={length}
          className='cursor-pointer accent-blue-600'
          onChange={(e)=>{setLength(e.target.value)}}/>
          <label className='text-orange-400 text-[16px] font-bold'>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
        <input type="checkbox"
        className='accent-blue-600 w-[20px] h-[15px]'
        id='numberInput'
        defaultChecked={numAllowed}
        onChange={()=>{
          setNumAllowed((prev)=> !prev);
        }} />
        <label htmlFor="numberInput" className='text-orange-400 font-bold text-[16px]'>Numbers</label>
        <input type="checkbox"
        className='accent-blue-600 w-[20px] h-[15px]'
        id='numberInput'
        defaultChecked={isChars}
        onChange={()=>{
          setIsChars((prev)=> !prev);
        }} />
        <label htmlFor="numberInput" className='font-bold text-orange-400 text-[16px]'>Characters</label>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
