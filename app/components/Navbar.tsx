"use client"
import { useState } from "react"
import { IoMenu, IoClose } from "react-icons/io5"

export default function Navbar({categories, storeLink}:any){

  const [open, setOpen] = useState(false)

  return(
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-yellow-500/20 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-4">

        {/* Logo */}
        <h1 className="text-lg sm:text-xl font-bold text-yellow-400">NY Gratitude</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-wrap gap-4 text-sm">
          <a href={storeLink} className="hover:text-yellow-400">Explore Our Store</a>
          {categories.map((cat:any,index:number)=>(
            <a key={index} href={cat.link} className="hover:text-yellow-400">{cat.name}</a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={()=>setOpen(!open)} className="text-white">
            {open ? <IoClose size={24}/> : <IoMenu size={24}/>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/90 border-t border-yellow-500/20">
          <a href={storeLink} className="block px-6 py-3 text-yellow-400 hover:bg-yellow-500/20 transition">Explore Our Store</a>
          {categories.map((cat:any,index:number)=>(
            <a key={index} href={cat.link} className="block px-6 py-3 text-white hover:text-yellow-400 hover:bg-yellow-500/20 transition">{cat.name}</a>
          ))}
        </div>
      )}
    </nav>
  )
}