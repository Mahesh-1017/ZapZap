
"use client"

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Zap } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export const Navbar = () => {
  const { cart, removeFromCart, placeOrder, user } = useApp();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full zap-glass border-b border-primary/10 px-4 md:px-8 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-primary p-1.5 rounded-lg group-hover:scale-110 transition-transform">
          <Zap className="h-5 w-5 text-background fill-background" />
        </div>
        <span className="text-xl font-bold tracking-tighter text-primary font-headline">ZAPZAP</span>
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <Link href="/orders">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <User className="h-5 w-5" />
            </Button>
          </Link>
        ) : null}

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="relative border-primary/20 hover:border-primary/50 bg-transparent">
              <ShoppingCart className="h-5 w-5 text-primary" />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 zap-gradient border-none px-1.5 min-w-[1.25rem] h-5 flex items-center justify-center text-[10px]">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md bg-card border-l border-primary/10">
            <SheetHeader>
              <SheetTitle className="text-primary font-headline flex items-center gap-2">
                Your Vault <ShoppingCart className="h-5 w-5" />
              </SheetTitle>
            </SheetHeader>
            <div className="mt-8 flex flex-col h-[calc(100vh-120px)]">
              <ScrollArea className="flex-1 pr-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                    <Zap className="h-12 w-12 mb-4 opacity-20" />
                    <p>Your cart is empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="h-20 w-20 rounded-lg overflow-hidden bg-muted border border-primary/5">
                          <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <h4 className="font-medium text-sm text-foreground">{item.name}</h4>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="text-sm font-bold text-primary mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="self-center text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
              
              {cart.length > 0 && (
                <div className="mt-auto pt-6 space-y-4">
                  <Separator className="bg-primary/10" />
                  <div className="flex justify-between items-center px-2">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-xl font-bold text-primary">${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button 
                    className="w-full zap-gradient border-none text-background font-bold h-12"
                    onClick={() => {
                        placeOrder();
                        // Close handled by user clicking or redirecting
                    }}
                  >
                    Confirm Purchase
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};
