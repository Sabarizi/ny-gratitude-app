"use client"
import { motion } from "framer-motion"
import Navbar from "./components/Navbar"

export default function Home() {

  const storeLink = "https://www.ebay.com/str/nygratitude?_trksid=p2334524.m570.l113337"

  const categories = [
    {name:"Home & Garden", image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c", link:"https://www.ebay.com/str/nygratitude/Home-Garden/_i.html?_sacat=11700&_trksid=p2334524.m570.l113337"},
    {name:"Sporting Goods", image:"https://images.unsplash.com/photo-1517649763962-0c623066013b", link:"https://www.ebay.com/str/nygratitude/Sporting-Goods/_i.html?_sacat=888&_trksid=p2334524.m570.l113337"},
    {name:"Business & Industrial", image:"https://images.unsplash.com/photo-1581092921461-eab62e97a780", link:"https://www.ebay.com/str/nygratitude/Business-Industrial/_i.html?_sacat=12576&_trksid=p2334524.m570.l113337"},
    {name:"Pet Supplies", image:"https://images.unsplash.com/photo-1518717758536-85ae29035b6d", link:"https://www.ebay.com/str/nygratitude/Pet-Supplies/_i.html?_sacat=1281&_trksid=p2334524.m570.l113337"},
    {name:"Health & Beauty", image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348", link:"https://www.ebay.com/str/nygratitude/Health-Beauty/_i.html?_sacat=26395&_trksid=p2334524.m570.l113337"},
    {name:"Crafts", image:"https://images.unsplash.com/photo-1503602642458-232111445657", link:"https://www.ebay.com/str/nygratitude/Crafts/_i.html?_sacat=14339&_trksid=p2334524.m570.l113337"}
  ]

  return (
    <main className="min-h-screen text-white bg-black">

      {/* NAVBAR */}
      <Navbar categories={categories} storeLink={storeLink}/>

      {/* HERO */}
      <section
        className="min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6 pt-32 pb-20 bg-cover bg-center relative"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1607082349566-187342175e2f)" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-3xl">
          <motion.h1
            initial={{opacity:0,y:-40}}
            animate={{opacity:1,y:0}}
            transition={{duration:1}}
            className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-blue-400 bg-clip-text text-transparent"
          >
            Welcome to NY Gratitude
          </motion.h1>

          <p className="mt-6 text-gray-300 text-sm sm:text-base md:text-lg">
            Discover trending products with trusted quality and great prices.
          </p>

          <a href={storeLink}>
            <button className="mt-8 sm:mt-10 px-6 sm:px-10 py-3 sm:py-4 rounded-full bg-gradient-to-r from-yellow-500 to-blue-600 font-semibold hover:scale-105 transition">
              Explore Our Store
            </button>
          </a>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <section className="px-4 sm:px-6 pb-24">
        <h2 className="text-2xl sm:text-3xl text-center font-bold text-yellow-400 mb-10 sm:mb-12">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {categories.map((cat,index)=>(
            <a
              key={index}
              href={cat.link}
              className="relative group overflow-hidden rounded-xl border border-yellow-500/30 hover:border-yellow-400 transition"
            >
              <img src={cat.image} className="w-full h-48 sm:h-56 md:h-60 object-cover group-hover:scale-105 transition duration-500"/>
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <h3 className="text-lg sm:text-xl font-semibold text-white">{cat.name}</h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-yellow-500/20 py-8 sm:py-10 text-center px-4">
        <h3 className="text-lg font-semibold text-yellow-400">NY Gratitude</h3>
        <p className="text-gray-400 mt-2 text-sm sm:text-base">Quality Products • Trusted eBay Store</p>
        <a href={storeLink} className="inline-block mt-4 text-blue-400 hover:text-yellow-400 text-sm sm:text-base">
          Visit Our eBay Store
        </a>
        <p className="text-gray-500 text-xs sm:text-sm mt-6">© 2026 NY Gratitude. All rights reserved.</p>
      </footer>

      {/* FLOATING CHATBOT */}
      

    </main>
  )
}