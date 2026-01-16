'use client'
import React from 'react'
import { useState } from 'react';

const Toggle = () => {
    const [enabled, setEnabled] = useState(false);

    return (
        <div onClick={() => setEnabled(!enabled)} className={`w-12 h-6 flex items-center p-1 rounded-full transition-colors cursor-pointer duration-300 ${enabled ? "bg-black" : "bg-gray-500"}`}>
            <div className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${enabled ? "translate-x-6" : ""} `} />
        </div>




    );
}

export default Toggle