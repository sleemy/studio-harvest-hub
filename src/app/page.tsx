import Image from 'next/image';
import { products, productCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import PublicHeader from '@/components/public-header';

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: {
    category?: string;
  };
}) {
  const currentCategory = searchParams?.category;
  const filteredProducts = currentCategory
    ? products.filter((p) => p.category === currentCategory)
    : products;

  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <header className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-primary">
              Fresh from the Farm
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
              Discover the best local agricultural products, brought to you by your community.
            </p>
          </header>
          
          <div className="flex flex-col md:flex-row gap-8">
            <aside className="w-full md:w-64">
              <h2 className="text-xl font-headline font-semibold mb-4">Categories</h2>
              <div className="flex flex-wrap md:flex-col gap-2">
                <Button variant={!currentCategory ? 'secondary' : 'ghost'} asChild>
                  <a href="/">All Products</a>
                </Button>
                {productCategories.map((category) => (
                  <Button
                    key={category}
                    variant={currentCategory === category ? 'secondary' : 'ghost'}
                    asChild
                  >
                    <a href={`/?category=${category}`}>{category}</a>
                  </Button>
                ))}
              </div>
            </aside>
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="flex flex-col overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
                    <CardHeader className="p-0">
                      <Image
                        src={product.image.imageUrl}
                        alt={product.name}
                        width={600}
                        height={400}
                        data-ai-hint={product.image.imageHint}
                        className="w-full h-48 object-cover"
                      />
                    </CardHeader>
                    <CardContent className="p-4 flex-1">
                      <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                      <CardTitle className="font-headline text-xl mb-1">{product.name}</CardTitle>
                      <CardDescription className="text-foreground/70">
                        From {product.seller.name}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-4 flex justify-between items-center">
                      <p className="text-lg font-bold text-primary">
                        ${product.price.toFixed(2)}
                      </p>
                      <Button>Add to Cart</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="py-6 mt-12">
        <div className="container mx-auto px-4">
          <Separator />
          <div className="pt-6 text-center text-sm text-foreground/60">
             <p>&copy; {new Date().getFullYear()} Harvest Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
