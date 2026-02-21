
"use client"

import React from 'react';
import { useApp, Product } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Volt-1 Headphones',
    description: 'Immersive sound with adaptive noise cancellation and neon lighting accents.',
    price: 299.99,
    category: 'Audio',
    imageUrl: PlaceHolderImages[0]?.imageUrl || 'https://picsum.photos/seed/zap1/600/600',
  },
  {
    id: '2',
    name: 'Chrono Pulse',
    description: 'Smart wristwatch with holographic display and health monitoring sensors.',
    price: 450.00,
    category: 'Wearables',
    imageUrl: PlaceHolderImages[1]?.imageUrl || 'https://picsum.photos/seed/zap2/600/600',
  },
  {
    id: '3',
    name: 'Zenith Deck',
    description: 'Mechanical keyboard with programmable LED switches and aerospace aluminum frame.',
    price: 189.50,
    category: 'Peripherals',
    imageUrl: PlaceHolderImages[2]?.imageUrl || 'https://picsum.photos/seed/zap3/600/600',
  },
  {
    id: '4',
    name: 'Echo Sphere',
    description: '360-degree spatial audio speaker with integrated AI assistant.',
    price: 129.99,
    category: 'Smart Home',
    imageUrl: PlaceHolderImages[3]?.imageUrl || 'https://picsum.photos/seed/zap4/600/600',
  },
  {
    id: '5',
    name: 'Warp Router',
    description: 'Tri-band Wi-Fi 7 router designed for lag-free gaming and ultra-fast streaming.',
    price: 349.00,
    category: 'Network',
    imageUrl: PlaceHolderImages[4]?.imageUrl || 'https://picsum.photos/seed/zap5/600/600',
  },
  {
    id: '6',
    name: 'Luma Glow',
    description: 'Adjustable RGB desk lamp with touch-sensitive controls and wireless charging base.',
    price: 79.99,
    category: 'Lifestyle',
    imageUrl: PlaceHolderImages[5]?.imageUrl || 'https://picsum.photos/seed/zap6/600/600',
  },
];

export default function Home() {
  const { user, loginAnonymously } = useApp();

  if (!user) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-background overflow-hidden">
        <div className="absolute inset-0 zap-gradient opacity-5 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-2xl mb-4">
            <Zap className="h-16 w-16 text-primary animate-pulse" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-foreground font-headline uppercase">
              Enter the <span className="text-primary">Vault</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto">
              The premier destination for futuristic tech. Shop anonymously, securely, and instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="zap-gradient text-background font-bold text-lg px-10 h-16 rounded-full border-none hover:scale-105 transition-transform"
              onClick={loginAnonymously}
            >
              Start Shopping <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <ShieldCheck className="h-4 w-4 text-secondary" />
              <span>No sign-up required</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 text-center opacity-20 text-[12vw] font-black text-primary pointer-events-none select-none overflow-hidden whitespace-nowrap">
          ZAPZAP ZAPZAP ZAPZAP ZAPZAP
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight text-foreground uppercase font-headline">
              Latest <span className="text-primary">Drops</span>
            </h2>
            <p className="text-muted-foreground">Handpicked gear for the modern enthusiast.</p>
          </div>
          
          <div className="flex gap-2">
            {['All', 'Audio', 'Wearables', 'Network'].map((cat) => (
              <Button key={cat} variant="outline" size="sm" className="bg-transparent border-primary/20 hover:border-primary text-xs uppercase tracking-widest">
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <footer className="border-t border-primary/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 opacity-50">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold tracking-tighter">ZAPZAP</span>
          </div>
          <p className="text-xs">© 2024 ZAPZAP INDUSTRIES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 text-xs uppercase tracking-widest">
            <span className="cursor-pointer hover:text-primary transition-colors">Security</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Privacy</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
