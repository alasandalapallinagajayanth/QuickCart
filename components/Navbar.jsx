"use client"
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { assets,BoxIcon,BagIcon} from "@/assets/assets";

const Navbar = () => {
  const { isSeller, router, user } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700">
      {/* Logo */}
      <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push("/")}
        src={assets.logo}
        alt="logo"
      />

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        <Link href="/" className="hover:text-gray-900 transition">Home</Link>
        <Link href="/all-products" className="hover:text-gray-900 transition">Shop</Link>
        <Link href="/" className="hover:text-gray-900 transition">About Us</Link>
        <Link href="/" className="hover:text-gray-900 transition">Contact</Link>
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      {/* Desktop Right Side */}
      <div className="hidden md:flex items-center gap-5">
        <Image className="w-4 h-4" src={assets.search_icon} alt="search icon" />
        {user ? (
          <div className="flex items-center gap-5">
            <UserButton afterSignOutUrl="/" />
            <button
              onClick={() => router.push("/cart")}
              className="flex items-center gap-2 hover:text-gray-900 transition"
            >
              <Image src={assets.cart_icon} alt="cart icon" className="w-5 h-5" />
              Cart
            </button>
            <button
              onClick={() => router.push("/my-orders")}
              className="flex items-center gap-2 hover:text-gray-900 transition"
            >
              <BagIcon className="w-5 h-5" />
              My Orders
            </button>
          </div>
        ) : (
          <SignInButton>
            <button className="flex items-center gap-2 hover:text-gray-900 transition">
              <Image src={assets.user_icon} alt="user icon" />
              Account
            </button>
          </SignInButton>
        )}
      </div>

      {/* Mobile Hamburger Menu */}
      <div className="md:hidden flex items-center gap-3">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <Image src={assets.menu_icon} alt="menu icon" className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-16 right-6 bg-white shadow-lg rounded-lg p-4 flex flex-col gap-4 z-50">
          <Link href="/">Home</Link>
          <Link href="/all-products">Shop</Link>
          <Link href="/">About Us</Link>
          <Link href="/contact">Contact</Link>
          {isSeller && <Link href="/seller">Seller Dashboard</Link>}
          {user ? (
            <>
              <Link href="/cart" className="flex items-center gap-2">
                <Image src={assets.cart_icon} alt="cart icon" className="w-5 h-5" />
                Cart
              </Link>
              <Link href="/my-orders" className="flex items-center gap-2">
                <BagIcon className="w-5 h-5" />
                My Orders
              </Link>
              <Link href="/all-products" className="flex items-center gap-2">
                <BoxIcon className="w-5 h-5" />
                Products
              </Link>
              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <SignInButton>
              <button className="flex items-center gap-2">
                <Image src={assets.user_icon} alt="user icon" />
                Account
              </button>
            </SignInButton>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
