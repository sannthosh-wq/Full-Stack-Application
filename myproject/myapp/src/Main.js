import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Dashboard from './Dashboard'
const Main = () => {
return (
    <div>

    <BrowserRouter>

        <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/log' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        </Routes>

    </BrowserRouter>

    </div>
)
}

export default Main