import React from 'react';

const TiktokIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M21 8.2c-1.5 1.1-3.3 2.8-5 2.8-1.7 0-3-1.8-3-3.6V3h3.5v7.2c0 2.4-1.8 4.3-4 4.3s-4-1.9-4-4.3V3H4v9.2c0 4.1 3.1 7.4 7 7.4s7-3.3 7-7.4c0-.1 0-.1 0-.2z" />
    </svg>
  );
};

export default TiktokIcon;
