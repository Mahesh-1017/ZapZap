
"use client"

import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { Product, useApp } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useApp();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 1500);
  };

  return (
    <Card className="group relative overflow-hidden bg-card border-primary/10 hover:border-primary/40 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={product.category}
        />
        <div className="absolute top-2 left-2">
          <Badge className="bg-background/80 backdrop-blur-md border-primary/20 text-primary text-[10px] uppercase tracking-widest">
            {product.category}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2 h-10">
          {product.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
        <Button
          size="icon"
          className={`rounded-full transition-all duration-300 ${
            isAdding ? 'bg-secondary' : 'zap-gradient'
          }`}
          onClick={handleAdd}
          disabled={isAdding}
        >
          {isAdding ? (
            <Check className="h-5 w-5 animate-in zoom-in" />
          ) : (
            <Plus className="h-5 w-5 text-background" />
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};
