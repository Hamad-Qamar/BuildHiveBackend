import React, { useState } from 'react';
import { Icons } from '../components/Icons';
import { Button } from '../components/Button';
import { CartItem } from '../types';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onNavigate: (page: string) => void;
  onPlaceOrder: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ 
  cartItems, 
  onNavigate, 
  onPlaceOrder 
}) => {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 2500; 
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setOrderPlaced(true);
      onPlaceOrder();
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <div className="mb-6 rounded-full bg-green-100 p-8 shadow-sm">
           <Icons.Check className="h-16 w-16 text-green-600" />
        </div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Order Placed Successfully!</h1>
        <p className="mb-8 max-w-md text-gray-500">
          Thank you for shopping with BuildHive. Your order <span className="font-bold text-gray-900">#BH-{Math.floor(Math.random() * 100000)}</span> has been confirmed and will be shipped shortly.
        </p>
        <div className="flex gap-4">
           <Button onClick={() => onNavigate('home')} variant="outline">Back to Home</Button>
           <Button onClick={() => onNavigate('products')}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm font-medium">
          <span className="text-gray-500 cursor-pointer" onClick={() => onNavigate('cart')}>Cart</span>
          <Icons.ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="text-primary">Checkout</span>
          <Icons.ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="text-gray-300">Confirmation</span>
        </nav>

        <form onSubmit={handlePlaceOrder} className="flex flex-col gap-8 lg:flex-row">
          
          {/* Left Column - Form */}
          <div className="flex-grow space-y-6">
            
            {/* Contact Info */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
               <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                 <Icons.User className="h-5 w-5 text-primary" /> Contact Information
               </h2>
               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                     <label className="text-xs font-medium text-gray-700">Email Address</label>
                     <input required type="email" placeholder="john@example.com" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-medium text-gray-700">Phone Number</label>
                     <input required type="tel" placeholder="0300 1234567" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
               </div>
            </div>

            {/* Shipping Address */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
               <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                 <Icons.MapPin className="h-5 w-5 text-primary" /> Shipping Address
               </h2>
               <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                     <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-700">First Name</label>
                        <input required type="text" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-700">Last Name</label>
                        <input required type="text" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                     </div>
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-medium text-gray-700">Street Address</label>
                     <input required type="text" placeholder="House 123, Street 4, Block A" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                     <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-700">City</label>
                        <input required type="text" placeholder="Lahore" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-700">State/Province</label>
                        <select className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                           <option>Punjab</option>
                           <option>Sindh</option>
                           <option>KPK</option>
                           <option>Balochistan</option>
                           <option>Islamabad</option>
                        </select>
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-700">Postal Code</label>
                        <input required type="text" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                     </div>
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-medium text-gray-700">Delivery Notes (Optional)</label>
                     <textarea rows={2} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Gate code, instructions, etc." />
                  </div>
               </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
               <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                 <Icons.CreditCard className="h-5 w-5 text-primary" /> Payment Method
               </h2>
               <div className="space-y-3">
                  {[
                    { id: 'cod', name: 'Cash on Delivery', icon: Icons.Cash, desc: 'Pay when you receive your order' },
                    { id: 'card', name: 'Credit / Debit Card', icon: Icons.CreditCard, desc: 'Secure payment via Stripe' },
                    { id: 'bank', name: 'Bank Transfer', icon: Icons.Bank, desc: 'Direct bank transfer' },
                    { id: 'wallet', name: 'JazzCash / EasyPaisa', icon: Icons.Mobile, desc: 'Pay via mobile wallet' },
                  ].map((method) => (
                    <label key={method.id} className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${paymentMethod === method.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                       <input 
                         type="radio" 
                         name="payment" 
                         value={method.id} 
                         checked={paymentMethod === method.id}
                         onChange={(e) => setPaymentMethod(e.target.value)}
                         className="h-4 w-4 text-primary border-gray-300 focus:ring-primary" 
                       />
                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm">
                          <method.icon className="h-5 w-5" />
                       </div>
                       <div>
                          <div className="font-bold text-gray-900">{method.name}</div>
                          <div className="text-xs text-gray-500">{method.desc}</div>
                       </div>
                    </label>
                  ))}
               </div>
            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-96">
             <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-6 text-xl font-bold text-gray-900">Order Summary</h2>
                
                <div className="mb-6 max-h-60 overflow-y-auto pr-2 space-y-4 no-scrollbar">
                   {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3">
                         <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 border border-gray-200">
                            <img src={item.image} alt="" className="h-full w-full object-cover" />
                         </div>
                         <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</h4>
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                               <span>Qty: {item.quantity}</span>
                               <span className="font-medium text-gray-900">PKR {(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
                   <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-900">PKR {subtotal.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium text-gray-900">{shipping === 0 ? 'Free' : `PKR ${shipping.toLocaleString()}`}</span>
                   </div>
                   <div className="flex justify-between text-gray-600">
                      <span>Tax (5%)</span>
                      <span className="font-medium text-gray-900">PKR {tax.toLocaleString()}</span>
                   </div>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-4">
                   <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span>PKR {total.toLocaleString()}</span>
                   </div>
                </div>

                <Button 
                   type="submit" 
                   size="lg" 
                   className="mt-8 w-full shadow-lg shadow-primary/25 disabled:opacity-70"
                   disabled={isProcessing}
                >
                   {isProcessing ? 'Processing...' : 'Place Order'}
                </Button>
                
                <div className="mt-4 text-center text-xs text-gray-500">
                   By placing this order, you agree to our <a href="#" className="underline">Terms of Service</a>
                </div>
             </div>
          </div>
          
        </form>
      </div>
    </div>
  );
};