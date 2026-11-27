import { useState } from 'react'
import './App.css'
import Navigation from '../components/navbar'
import Nero from '../components/hero'

const app = () =>{
  return(
    <div>
      <Navigation />
      <Nero />
    </div>
  )
}

export default app ;