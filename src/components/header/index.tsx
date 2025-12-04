"use client";

import { BookOpen, CreditCard, Github, Menu, Users, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

const navItems = [
  { name: "Features", href: "#features", icon: Zap },
  { name: "Templates", href: "#templates", icon: BookOpen },
  { name: "Pricing", href: "#pricing", icon: CreditCard },
  { name: "Community", href: "#community", icon: Users },
  { name: "Github", href: "#github", icon: Github },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-background/80 border-primary/10 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-xl">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link className="text-2xl font-bold" href={"/"}>
            <div className="animate-fade-in flex items-center gap-2">
              <Image
                src={require("@/assets/logo.png")}
                width={200}
                height={190}
                alt=""
              />
            </div>
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-primary animate-fade-in flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
          {/* Desktop Auth Buttons */}
          <div className="animate-fade-in hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm" className="hover:text-white">
              Sign In
            </Button>
            <Button variant="hero" size="sm">
              Get Started Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size={"sm"} className="p-2">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-background/95 border-primary/20 w-80 p-6 backdrop-blur-xl"
            >
              <div className="mb-8 flex items-center justify-between px-2">
                <Link className="text-2xl font-bold" href={"/"}>
                  <div className="animate-fade-in flex items-center gap-2">
                    <Image
                      src={require("@/assets/logo.png")}
                      width={200}
                      height={190}
                      alt=""
                    />
                  </div>
                </Link>
              </div>
              <nav className="-mt-10 mb-8 space-y-4 px-2">
                {navItems.map((item, index) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-muted-foreground hover:text-primary animate-fade-in hover:bg-secondary/50 flex items-center gap-3 rounded-lg p-3 text-base font-medium transition-colors"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </a>
                ))}
              </nav>
              <div className="space-y-3 px-2">
               <div className="w-[80%] mx-auto flex flex-col gap-y-4 justify-start">

                  <Button
                    variant="ghost"
                    size="lg"
                    className="justify-start"
                    onClick={() => {setIsOpen(false)}}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="hero"
                    size="lg"
                    className="justify-start"
                     onClick={() => {setIsOpen(false)}}
                  >
                    Get Started Free
                  </Button>
               </div>
                
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
