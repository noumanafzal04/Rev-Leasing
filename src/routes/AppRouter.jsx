import React from 'react'
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import Home from "../pages/home/Home.jsx";
import People from "../pages/people/People.jsx";
import ProcessEfficiency from "../pages/process-efficiency/ProcessEfficiency.jsx";
import Product from "../pages/product/Product.jsx";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/people" element={<People />} />
                <Route path="/process-efficiency" element={<ProcessEfficiency />} />
                <Route path="/product" element={<Product />} />
            </Routes>
        </BrowserRouter>
    )
}
