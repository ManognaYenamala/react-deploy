import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavLinks = () => {
  const links = [
   
    { name: "Projects", url: "/projects" },
    { name: "Skills", url: "/skills" },
    { name: "Education", url: "/education" },
    { name: "Contact", url: "/contact" },
  ];

  const location = useLocation();

  return (
    <div className='flex gap-6 items-center h-full [&>div]:transition-transform [&>div]:duration-300 [&>div]:ease-in-out [&>div:hover]:scale-110 [&>div:hover]:text-turq-300 [&>div:hover]:-translate-y-2  w-full text-2xl flex justify-around items-center text-poppins cursor-pointer '>
      {links.map((link, index) => (
        <div className={`${location.pathname==link.url?" border-b-[3px] border-white text-turq-400":""}   h-full flex items-center`}>
          <Link key={index} to={link.url}>{link.name}</Link>
        </div>
      ))}
    </div>
  );
};

export default NavLinks;