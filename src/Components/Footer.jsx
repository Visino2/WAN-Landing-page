import React from "react";

export default function Navbar() {
  return (
    <div className="w-full bg-black text-white p-10">
    
      <div className="flex items-center justify-between ">
        
        <div className="flex items-center gap-2">
          <img
            src="/download.jpg" 
            alt="Krea AI"
            className="w-10 h-10"
          />
          <span className="font-medium">Krea AI</span>
        </div>

        
        <div className="flex items-center gap-2">
          <span className="text-lg text-gray-300">curated by</span>
          <img
            src="/wed.jpg" 
            alt="Mobbin"
            className="h-8 "
          />
        </div>
      </div>

     
    </div>
  );
}
