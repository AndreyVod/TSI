import React from 'react'
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";

export const Header = () => {
    return (
        <div>
            <Link to='/'>Home</Link>
            <Link to = '/about'>О нас</Link>
                <Link to = '/contacts'>Контакты</Link>
                <Link to = '/sign'>Авторизоваться</Link>
        </div>
    )
}