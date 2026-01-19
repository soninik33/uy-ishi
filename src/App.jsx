import React, { useState } from "react";

const linksLeft = ["About Us", "Blog", "Careers", "Support"];
const linksCenter = ["Home", "Menu", "Services", "Offers"];

const App = () => {
  return (
    <div className="relative px-6 md:px-10">

      <nav className="flex items-center justify-between py-4">
        <div className="flex items-center gap-12">
          <img src="/Logo.png" alt="Logo" className="w-28" />
          <ul className="flex gap-8 md:gap-10">
            <li><a href="#">Home</a></li>
            <li className="flex gap-1 items-center">
              <a href="#">Menu</a>
              <img src="/Group 2.png" alt="" />
            </li>
            <li className="flex gap-1 items-center">
              <a href="#">Services</a>
              <img src="/Group 2.png" alt="" />
            </li>
            <li><a href="#">Offers</a></li>
          </ul>
        </div>
        <div className="flex gap-4 items-center">
          <img src="/Vector (1).png" alt="" />
          <button className="bg-green-500 text-white px-5 py-2 rounded-full flex gap-2 hover:bg-green-600 transition">
            <img src="/Vector.png" alt="" />
            Contact
          </button>
        </div>
      </nav>

      <section className="mt-20 max-w-xl">
        <h1 className="text-5xl font-bold">
          Dive into Delights Of Delectable <span className="text-green-500">Food</span>
        </h1>
        <p className="mt-5 text-gray-600">
          Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship
        </p>
        <div className="mt-8 flex gap-4">
          <button className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition">
            Order Now
          </button>
          <button className="border px-6 py-3 rounded-full hover:bg-gray-100 transition">
            Watch Video
          </button>
        </div>
      </section>

      <img src="/Intersect.png" alt="" className="absolute right-10 top-20 w-72 md:w-96" />

      <section className="mt-32 text-center">
        <p className="text-red-500 font-semibold tracking-widest uppercase">Customer Favorites</p>
        <h2 className="text-4xl font-bold mt-2">Popular Categories</h2>
      </section>
      <div className="mt-16 flex flex-wrap justify-center gap-10">
        <CategoryCard image="/food1.png" title="Main Dish" text="(86 dishes)" />
        <CategoryCard image="/food2.png" title="Break Fast" text="(12 items)" />
        <CategoryCard image="/food3.png" title="Dessert" text="(48 items)" />
        <CategoryCard image="/food4.png" title="Browse All" text="(255 items)" />
      </div>

      <section className="mt-32">
        <p className="text-red-500 font-semibold tracking-widest uppercase">Special Dishes</p>
        <h2 className="text-4xl font-bold mt-2">
          Standout Dishes From Our Menu
        </h2>
      </section>
      <div className="mt-16 flex flex-wrap justify-center gap-10">
        <DishCard image="/salad1.png" title="Fattoush salad" desc="Description of the item" price="$24.00" rating="4.9"/>
        <DishCard image="/salad2.png" title="Vegetable salad" desc="Description of the item" price="$26.00" rating="4.5"/>
        <DishCard image="/salad3.png" title="Egg vegi salad" desc="Description of the item" price="$26.00" rating="4.5"/>
      </div>

      <section className="mt-32 flex flex-col md:flex-row items-center gap-80">
        <img className="w-full md:w-96" src="/shef.png" alt="Chef" />
        <div className="max-w-xl">
          <p className="text-red-500 font-semibold tracking-widest uppercase">Testimonials</p>
          <h1 className="text-5xl font-bold mt-4 leading-tight">
            What Our Customers <br /> Say About Us
          </h1>
          <p className="mt-6 text-gray-600 leading-relaxed">
            “I had the pleasure of dining at Foodi last night, and I'm still raving
            about the experience! The attention to detail in presentation and
            service was impeccable”
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-2 border-white" src="/Mask group.png" alt="customer1" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src="/Mask group (1).png" alt="customer2" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src="/Mask group (2).png" alt="customer3" />
            </div>
            <div>
              <p className="font-semibold">Customer Feedback</p>
              <p className="text-sm text-gray-600">⭐ 4.9 <span className="ml-1">(18.6k Reviews)</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-32 flex flex-col md:flex-row items-start gap-62">
        <div className="max-w-xl flex-shrink-0">
          <p className="text-red-500 font-semibold tracking-widest uppercase">Our Story & Services</p>
          <h1 className="text-5xl font-bold mt-4 leading-tight">Our Culinary Journey And Services</h1>
          <p className="mt-6 text-gray-600 leading-relaxed">
            Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality.
          </p>
          <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition">Explore</button>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <CategoryCard image="/Vector (2).png" title="Catering" text="Delight your guests with our flavors and presentation" />
          <CategoryCard image="/fi-rr-time-fast.png" title="Fast Delivery" text="We deliver your order promptly to your door" />
          <CategoryCard image="/fi-rr-shopping-cart-check.png" title="Online Ordering" text="Explore menu & order with ease using our online ordering"/>
          <CategoryCard image="/fi-rr-gift.png" title="Gift Cards" text="Give the gift of exceptional dining with Foodi Gift Cards" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

const CategoryCard = ({ image, title, text }) => (
  <div className="bg-yellow-50 w-48 p-6 rounded-2xl text-center shadow hover:scale-105 transition">
    <img src={image} alt="" className="mx-auto mb-4 w-16" />
    <p className="font-semibold">{title}</p>
    <p className="text-gray-500 text-sm">{text}</p>
  </div>
);

const DishCard = ({ image, title, desc, price, rating }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative bg-white w-64 p-6 rounded-2xl shadow hover:scale-105 transition">
      <button onClick={() => setLiked(!liked)} className="absolute top-4 right-4 text-2xl">
        {liked ? "❤️" : "🤍"}
      </button>
      <img src={image} alt="" className="mx-auto mb-4 w-32" />
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-1">{desc}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="font-bold text-green-500">{price}</span>
        <span>⭐ {rating}</span>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-white text-gray-700 mt-32">
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <img className="text-lg font-semibold mb-2" src="/Logo.png" alt="" />
          <p className="text-sm text-gray-500 max-w-xs">Savor the artistry where every dish is a culinary masterpiece</p>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Useful links</h4>
          <ul className="space-y-3 text-sm">
            {linksLeft.map((t) => <li key={t}><a href="#" className="text-gray-500 hover:text-gray-900 transition">{t}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Main Menu</h4>
          <ul className="space-y-3 text-sm">
            {linksCenter.map((t) => <li key={t}><a href="#" className="text-gray-500 hover:text-gray-900 transition">{t}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><a href="mailto:example@email.com" className="hover:text-gray-900 transition">example@email.com</a></li>
            <li>+64 958 248 966</li>
            <li><a href="#" className="hover:text-gray-900 transition">Social media</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-gray-100 text-sm text-gray-400 text-center">
        Copyright © {new Date().getFullYear()} FOODI | All rights reserved
      </div>
    </div>
  </footer>
);

export default App;