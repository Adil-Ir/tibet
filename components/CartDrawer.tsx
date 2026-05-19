"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { HiShoppingBag, HiCreditCard, HiXMark } from "react-icons/hi2";

export default function CartDrawer() {
  const { isCartOpen, toggleCart, items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={toggleCart}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-white/90 backdrop-blur-xl shadow-2xl dark:bg-slate-950/90 transition-transform transform translate-x-0 flex flex-col h-full border-l border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center justify-between p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-sky-900 dark:text-sky-50">Your Beauty Bag 🛍️</h2>
          <button
            onClick={toggleCart}
            aria-label="Close cart"
            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <HiXMark className="h-6 w-6" aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-4xl mb-4" aria-hidden>✨</p>
              <p className="text-sky-600/80 dark:text-sky-300/80">Your bag is empty — time to treat yourself!</p>
              <button
                onClick={toggleCart}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:from-sky-400 hover:to-cyan-400 transition-all"
              >
                <HiShoppingBag className="h-5 w-5" aria-hidden />
                Shop Beauty
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between text-base font-semibold text-slate-900 dark:text-white">
                        <h3>{item.name}</h3>
                        <p className="ml-4 text-sky-600 dark:text-sky-300">{item.price}</p>
                      </div>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
                        >
                          -
                        </button>
                        <span className="px-3 font-medium text-slate-900 dark:text-white">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="font-medium text-red-500 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200/50 p-6 dark:border-slate-800/50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md">
            <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white mb-4">
              <p>Subtotal</p>
              <p>${totalPrice.toFixed(2)}</p>
            </div>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400 mb-6">
              Shipping and taxes calculated at checkout.
            </p>
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-4 text-base font-semibold text-white shadow-md hover:from-sky-400 hover:to-cyan-400 hover:shadow-lg transition-all active:scale-[0.98]">
              <HiCreditCard className="h-5 w-5" aria-hidden />
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
