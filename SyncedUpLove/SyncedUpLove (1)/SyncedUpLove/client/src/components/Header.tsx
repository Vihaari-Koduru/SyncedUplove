import { useState } from "react";
import { Link } from "wouter";
import Logo from "./Logo";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger, 
  SheetClose 
} from "@/components/ui/sheet";

export default function Header() {
  return (
    <header className="py-4 px-6 md:px-12 bg-white shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Logo />
        </Link>
        
        <nav className="hidden md:flex space-x-6 text-sm font-medium">
          <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
            Home
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/horoscopes" className="text-gray-600 hover:text-primary transition-colors">
            Horoscopes
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-primary">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col space-y-4 mt-8">
              <SheetClose asChild>
                <Link href="/" className="text-primary hover:text-primary/80 transition-colors px-2 py-1">
                  Home
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/about" className="text-gray-600 hover:text-primary transition-colors px-2 py-1">
                  About
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/horoscopes" className="text-gray-600 hover:text-primary transition-colors px-2 py-1">
                  Horoscopes
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors px-2 py-1">
                  Contact
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
