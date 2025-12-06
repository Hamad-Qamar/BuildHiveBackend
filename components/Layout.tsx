import React, { useState } from 'react';
import { Icons } from './Icons';
import { Button } from './Button';

interface HeaderProps {
  onNavigate?: (page: string) => void;
  activePage?: string;
  cartItemCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activePage, cartItemCount = 0 }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    if (onNavigate) onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={(e) => handleNav(e, 'home')}>
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Icons.Tools className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">BuildHive</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {['Home', 'Products', 'Categories', 'About Us', 'Contact'].map((item) => {
               const pageSlug = item.toLowerCase().replace(' ', '');
               // Simple active state check
               const isActive = activePage === pageSlug || 
                                (item === 'Home' && activePage === 'home') || 
                                (item === 'Products' && activePage === 'products');
               
               return (
                <a 
                  key={item}
                  href="#" 
                  onClick={(e) => handleNav(e, pageSlug === 'categories' ? 'products' : pageSlug)} 
                  className={`text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary font-semibold' : 'text-gray-600'}`}
                >
                  {item}
                </a>
               )
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="relative hidden xl:block">
               <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search supplies..." 
                 className="h-10 w-64 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
               />
            </div>

            <div className="flex items-center gap-4">
               <button className="text-gray-500 hover:text-primary transition-colors">
                  <Icons.User className="h-6 w-6" />
               </button>
               
               <button 
                  className="relative text-gray-500 hover:text-primary transition-colors group"
                  onClick={(e) => handleNav(e, 'cart')}
                >
                  <Icons.Cart className="h-6 w-6 group-hover:scale-110 transition-transform" />
                  {cartItemCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-md animate-in zoom-in">
                      {cartItemCount}
                    </span>
                  )}
                </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <Icons.Menu className="h-6 w-6 rotate-90 transition-transform" /> : <Icons.Menu className="h-6 w-6 transition-transform" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
           <nav className="flex flex-col gap-4">
              {['Home', 'Products', 'Categories', 'About Us', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  onClick={(e) => handleNav(e, item === 'Categories' ? 'products' : item.toLowerCase().replace(' ', ''))}
                  className="flex items-center justify-between py-2 text-base font-medium text-gray-600 hover:text-primary"
                >
                  {item}
                  <Icons.ChevronRight className="h-4 w-4 text-gray-300" />
                </a>
              ))}
              <div className="border-t border-gray-100 pt-4 mt-2 space-y-4">
                 <div className="relative">
                    <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search supplies..." 
                      className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none"
                    />
                 </div>
                 <div className="flex justify-between items-center px-2 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <span className="font-medium text-gray-900">Account</span>
                    <Icons.User className="h-5 w-5 text-gray-600" />
                 </div>
                 <div className="flex justify-between items-center px-2 py-2 hover:bg-gray-50 rounded-lg cursor-pointer" onClick={(e) => handleNav(e, 'cart')}>
                    <span className="font-medium text-gray-900">Cart ({cartItemCount})</span>
                    <Icons.Cart className="h-5 w-5 text-gray-600" />
                 </div>
              </div>
           </nav>
        </div>
      )}
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 mb-16">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
               <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                  <Icons.Tools className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">BuildHive</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Pakistan's premier marketplace for construction resources. We connect builders, contractors, and DIY enthusiasts with top-quality tools and materials.
            </p>
            <div className="flex gap-4">
              {[Icons.Facebook, Icons.Twitter, Icons.Linkedin, Icons.Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-primary hover:text-white hover:-translate-y-1">
                      <Icon className="h-4 w-4" />
                  </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-10">
            <h4 className="mb-6 text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              {['Home', 'Products', 'About Us', 'Contact', 'Terms & Conditions', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-700 group-hover:bg-primary transition-colors"></span> 
                      {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 text-lg font-bold text-white">Contact Us</h4>
            <ul className="space-y-6 text-sm text-slate-400">
              <li className="flex items-start gap-4">
                 <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-primary">
                    <Icons.MapPin className="h-4 w-4" />
                 </div>
                 <span className="leading-relaxed">123 Construction Avenue, Industrial Zone,<br/>Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-4">
                 <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-primary">
                    <Icons.Phone className="h-4 w-4" />
                 </div>
                 <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-4">
                 <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-primary">
                    <Icons.Mail className="h-4 w-4" />
                 </div>
                 <span>support@buildhive.pk</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2024 BuildHive. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
        </div>
      </div>
    </footer>
  );
};
