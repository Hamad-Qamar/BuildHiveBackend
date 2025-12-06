import React, { useState } from 'react';
import { Icons } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { Product } from '../types';

interface ProductsPageProps {
  mockProducts: Product[];
  onNavigate: (page: string, productId?: string) => void;
}

// Sidebar Component
const FilterSidebar = () => {
  const [openCategory, setOpenCategory] = useState(true);
  const [openRating, setOpenRating] = useState(true);
  const [openDate, setOpenDate] = useState(true);

  return (
    <div className="w-full space-y-6 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      {/* Category Filter */}
      <div className="border-b border-gray-100 pb-4">
        <button 
          onClick={() => setOpenCategory(!openCategory)}
          className="flex w-full items-center justify-between py-2 text-sm font-bold text-gray-900"
        >
          Category
          {openCategory ? <Icons.ChevronUp className="h-4 w-4" /> : <Icons.ChevronDown className="h-4 w-4" />}
        </button>
        {openCategory && (
           <div className="mt-2 space-y-2">
             <div className="flex items-center justify-between text-sm font-bold text-gray-900">
                <span>All Categories</span>
                <span>25489</span>
             </div>
             {['Heavy Machinery', 'Hand Tools', 'Power Tools', 'Safety Gear', 'Plumbing', 'Electrical', 'Cement & Stone', 'Wood'].map((cat, i) => (
                <div key={i} className="flex items-center justify-between text-xs text-gray-500 hover:text-primary cursor-pointer">
                    <span>{cat}</span>
                    <span>{Math.floor(Math.random() * 1500)}</span>
                </div>
             ))}
           </div>
        )}
      </div>

       {/* Rating Filter */}
       <div className="border-b border-gray-100 pb-4">
        <button 
          onClick={() => setOpenRating(!openRating)}
          className="flex w-full items-center justify-between py-2 text-sm font-bold text-gray-900"
        >
          Rating
          {openRating ? <Icons.ChevronUp className="h-4 w-4" /> : <Icons.ChevronDown className="h-4 w-4" />}
        </button>
        {openRating && (
           <div className="mt-2 space-y-3">
             <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="rating" className="h-4 w-4 text-primary border-gray-300 focus:ring-primary" />
                <span className="text-xs text-gray-500">View All</span>
                <span className="ml-auto text-xs text-gray-400">(1859)</span>
             </label>
             {[1, 2, 3, 4, 5].map((star) => (
                <label key={star} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="rating" className="h-4 w-4 text-primary border-gray-300 focus:ring-primary" />
                    <span className="text-xs text-gray-500">{star} Star and above</span>
                    <span className="ml-auto text-xs text-gray-400">({Math.floor(Math.random() * 8000)})</span>
                </label>
             ))}
           </div>
        )}
      </div>
    </div>
  );
};

export const ProductsPage: React.FC<ProductsPageProps> = ({ mockProducts, onNavigate }) => {
  const gridProducts = Array(12).fill(null).map((_, i) => ({
      ...mockProducts[i % mockProducts.length],
      id: `p-grid-${i}`
  }));

  return (
    <div className="bg-white min-h-screen">
       {/* Hero Section */}
       <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30 py-16">
        <div className="absolute left-[10%] top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 opacity-80 blur-sm"></div>
        <div className="absolute right-[10%] top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-gradient-to-tr from-violet-300 to-purple-400 opacity-80 blur-sm"></div>
        
        <div className="container relative mx-auto px-4 text-center z-10">
            <h1 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              100k+ Construction Resources <br/> Available
            </h1>
            <p className="mb-8 text-sm text-gray-500">
              Starting a construction project? Don't worry, we got you covered.
            </p>

            <div className="mx-auto flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-lg shadow-blue-100/50">
               <input 
                 type="text" 
                 placeholder="Search Construction Material & more..." 
                 className="flex-1 bg-transparent px-6 py-2 text-sm text-gray-600 placeholder:text-gray-400 focus:outline-none"
               />
               <button className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white transition-colors hover:bg-blue-600 shadow-md shadow-blue-500/30">
                 <Icons.Search className="h-4 w-4" />
               </button>
            </div>
        </div>
       </section>

       <section className="container mx-auto px-6 py-10">
          <div className="flex flex-col gap-8 lg:flex-row">
             {/* Left Column - Filters */}
             <div className="w-full lg:w-64 flex-shrink-0 hidden lg:block">
                <FilterSidebar />
             </div>

             {/* Right Column - Content */}
             <div className="flex-1">
                
                {/* Filter Top Bar */}
                <div className="mb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Button variant="outline" className="gap-2 rounded-xl px-4 py-2 text-sm text-primary border-primary/20 bg-primary/5 hover:bg-primary/10">
                            <Icons.Filter className="h-4 w-4" /> Filters
                        </Button>

                        <div className="flex flex-wrap items-center gap-2">
                             {['All Items', 'Best Match', 'Best Rating', 'Trending', 'Best Offers', 'Best Selling'].map((filter, i) => (
                                <button 
                                  key={filter} 
                                  className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${i === 0 ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                                >
                                    {filter}
                                </button>
                             ))}
                             <div className="ml-2 flex items-center gap-1 border-l pl-4 border-gray-200">
                                <button className="p-1.5 text-gray-400 hover:text-gray-900"><Icons.List className="h-5 w-5" /></button>
                                <button className="p-1.5 text-white bg-slate-900 rounded"><Icons.Grid className="h-5 w-5" /></button>
                             </div>
                        </div>
                    </div>

                    {/* Secondary Filters */}
                    <div className="flex flex-wrap items-center gap-4 border-t border-b border-gray-100 py-4">
                         <div className="flex items-center gap-4 text-xs font-medium text-gray-900">
                            <span>Tag</span>
                            <div className="relative">
                                <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400" />
                                <input type="text" placeholder="Search by tag..." className="w-64 rounded-md border border-gray-200 bg-white py-1.5 pl-8 pr-3 text-xs focus:border-primary focus:outline-none" />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">Clear</button>
                            </div>
                         </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                   {gridProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        variant="grid" 
                        showPlaceholder={true} 
                        onNavigate={onNavigate}
                      />
                   ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex justify-end">
                    <div className="flex gap-2">
                        <button className="h-8 w-8 rounded-md bg-slate-900 text-xs font-medium text-white shadow-md">1</button>
                        {[2, 3, 4, 5].map(page => (
                            <button key={page} className="h-8 w-8 rounded-md border border-gray-200 bg-white text-xs font-medium text-gray-500 hover:bg-gray-50">{page}</button>
                        ))}
                        <button className="flex h-8 items-center gap-1 rounded-md border border-gray-200 bg-white px-3 text-xs font-medium text-gray-500 hover:bg-gray-50">
                            Next <Icons.ArrowRight className="h-3 w-3" />
                        </button>
                    </div>
                </div>

             </div>
          </div>
       </section>

       {/* Free Resources Carousel Section */}
       <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-6">
              <div className="mb-8 flex items-end justify-between">
                  <div>
                      <h2 className="text-2xl font-bold text-gray-900">Free Resources</h2>
                      <p className="mt-2 max-w-lg text-sm text-gray-500">
                          Essential safety guides and estimation templates chosen by our content specialists.
                      </p>
                  </div>
                  <Button variant="gradient" className="bg-blue-500 from-blue-500 to-blue-600 shadow-blue-500/30">View All Items</Button>
              </div>

              <div className="relative">
                   <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
                      {mockProducts.slice(0, 4).map((product) => (
                           <div key={`free-${product.id}`} className="min-w-[280px] sm:min-w-[300px]">
                               <ProductCard product={{...product, price: 0}} variant="grid" showPlaceholder={true} onNavigate={onNavigate} />
                           </div>
                      ))}
                   </div>
              </div>
          </div>
       </section>
    </div>
  );
};
