
"use client"

import React from 'react';
import { useApp } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, Clock, ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const { orders, user } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Package className="h-16 w-16 text-muted-foreground mb-4 opacity-20" />
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground mb-6">Please login anonymously to view your order history.</p>
        <Link href="/">
          <Button variant="default">Go Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <div className="mb-10 flex items-center justify-between">
          <div className="space-y-1">
            <Link href="/" className="inline-flex items-center text-xs text-muted-foreground hover:text-primary mb-2 transition-colors">
              <ArrowLeft className="h-3 w-3 mr-1" /> Back to Store
            </Link>
            <h1 className="text-3xl font-black tracking-tight uppercase font-headline">
              Order <span className="text-primary">Vault</span>
            </h1>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Account ID</p>
            <p className="text-sm font-mono text-primary">{user.id}</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 zap-glass rounded-2xl border border-primary/5">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-medium mb-1">No orders yet</h3>
            <p className="text-muted-foreground mb-6">Your confirmed purchases will appear here.</p>
            <Link href="/">
              <Button variant="outline" className="border-primary/20 hover:border-primary">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="bg-card border-primary/10 hover:border-primary/30 transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-primary/5">
                  <div className="space-y-1">
                    <CardTitle className="text-sm font-mono text-primary flex items-center gap-2">
                      <Clock className="h-4 w-4" /> {order.id}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-foreground">${order.total.toFixed(2)}</p>
                    <p className="text-[10px] text-secondary uppercase font-bold tracking-widest">Confirmed</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded bg-muted overflow-hidden border border-primary/5">
                            <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                          </div>
                          <span className="text-foreground">
                            {item.name} <span className="text-muted-foreground ml-1">x{item.quantity}</span>
                          </span>
                        </div>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <Button variant="ghost" size="sm" className="text-[10px] uppercase tracking-widest h-8 px-3 text-muted-foreground hover:text-primary">
                      Track Shipment <ExternalLink className="h-3 w-3 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
