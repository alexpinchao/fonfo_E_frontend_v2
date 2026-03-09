import React from "react";

export const SkipToContent = () =>{
    return (
        <a
        href="#main-content"
        className="
        sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
        focus:z-[100] focus:px-6 focus:py-3 focus:bg-[#004884] focus:text-white 
        focus:rounded-lg focus:font-bold focus:shadow-lg outline-none 
        focus:ring-4 focus:ring-[#00CCCC] transition-all
        "
        >saltar al contenido principal</a>
    );
};