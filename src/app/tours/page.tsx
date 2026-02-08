"use client";

import { useState, useEffect } from "react";
import "./tours.css";
import { data } from "@/lib/service/data";

const Page = () => {
  const [toursData, setToursData] = useState<{
    text: string;
    images: string[];
    extraText: string[];
  } | null>(null);
  const [selectedText, setSelectedText] = useState<string | null>(null);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      const myData = await data();
      setToursData(myData.tours);
      setSelectedText(myData.tours.text); 
    };

    fetchData();
  }, []);

  
  if (!toursData) {
    return <div className="text-white text-center">Loading...</div>;
  }

  return (
    <div className="py-21 px-36 flex flex-col items-center min-h-screen">
      <div className="max-w-lg text-center">
        <h1 className="text-5xl font-bold mb-6 text-white">
          Explore Our <span className="text-orange-500">Tours</span>
        </h1>
        {/* Display the selected text */}
        <p className="mb-6 whitespace-pre-line text-lg text-white">{selectedText}</p>
      </div>

      {/* Render all images as clickable thumbnails */}
      <div className="flex justify-center gap-8">
        {toursData.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Tour Image ${index + 1}`}
            className="w-32 h-32 object-cover rounded-lg cursor-pointer"
            onClick={() => setSelectedText(toursData.extraText[index])} // Update the selected text on click
          />
          
        ))}
      </div>

      
    </div>
  );
};

export default Page;