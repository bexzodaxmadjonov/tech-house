import { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Home } from './components/Home';
import { ProductListing } from './components/ProductListing';
import { ProductDetail } from './components/ProductDetail';
import { ShoppingBasket } from './components/ShoppingBasket';
import { Checkout } from './components/Checkout';
import { Contact } from './components/Contact';
import { SearchResults } from './components/SearchResults';
import { ProductComparison } from './components/ProductComparison';
import { AccountPage } from './components/AccountPage';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [basketItems, setBasketItems] = useState<any[]>([]);

  // Get query parameters
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category') || '';
  const productId = queryParams.get('productId') ? Number(queryParams.get('productId')) : null;
  const searchQuery = queryParams.get('query') || '';
  const compareIds = queryParams.get('ids') ? queryParams.get('ids')!.split(',').map(Number) : [];

  const addToBasket = (product: any, quantity: number = 1) => {
    setBasketItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setBasketItems(prev => prev.filter(item => item.id !== productId));
    } else {
      setBasketItems(prev =>
        prev.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromBasket = (productId: number) => {
    setBasketItems(prev => prev.filter(item => item.id !== productId));
  };

  const navigateTo = (page: string, data?: any) => {
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Build the path based on the page and data
    let path = '/';
    let searchParams = new URLSearchParams();

    switch (page) {
      case 'home':
        path = '/';
        break;
      case 'products':
        path = '/products';
        if (data?.category) searchParams.set('category', data.category);
        break;
      case 'product-detail':
        path = '/product';
        if (data?.productId !== undefined) searchParams.set('productId', data.productId);
        break;
      case 'basket':
        path = '/basket';
        break;
      case 'checkout':
        path = '/checkout';
        break;
      case 'contact':
        path = '/contact';
        break;
      case 'search':
        path = '/search';
        if (data?.query) searchParams.set('query', data.query);
        break;
      case 'compare':
        path = '/compare';
        if (data?.productIds && Array.isArray(data.productIds) && data.productIds.length > 0) {
          searchParams.set('ids', data.productIds.join(','));
        }
        break;
      case 'account':
        path = '/account';
        break;
      case 'about':
        path = '/about';
        break;
      default:
        path = '/';
    }

    // Add search params if any
    const queryString = searchParams.toString();
    const fullPath = queryString ? `${path}?${queryString}` : path;

    navigate(fullPath);
  };

  // Calculate basket count once
  const basketCount = basketItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="center" richColors />
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home navigateTo={navigateTo} basketCount={basketCount} />} />
            <Route path="/products" element={
              <ProductListing
                category={category}
                navigateTo={navigateTo}
                basketCount={basketCount}
              />
            } />
            <Route path="/product" element={
              <ProductDetail
                productId={productId}
                navigateTo={navigateTo}
                addToBasket={addToBasket}
                basketCount={basketCount}
              />
            } />
            <Route path="/basket" element={
              <ShoppingBasket
                items={basketItems}
                updateQuantity={updateQuantity}
                removeFromBasket={removeFromBasket}
                navigateTo={navigateTo}
              />
            } />
            <Route path="/checkout" element={
              <Checkout
                items={basketItems}
                navigateTo={navigateTo}
              />
            } />
            <Route path="/contact" element={
              <Contact
                navigateTo={navigateTo}
                basketCount={basketCount}
              />
            } />
            <Route path="/search" element={
              <SearchResults
                query={searchQuery}
                navigateTo={navigateTo}
                basketCount={basketCount}
              />
            } />
            <Route path="/compare" element={
              <ProductComparison
                navigateTo={navigateTo}
                basketCount={basketCount}
                productIds={compareIds}
              />
            } />
            <Route path="/account" element={
              <AccountPage
                navigateTo={navigateTo}
                basketCount={basketCount}
              />
            } />
            <Route path="/about" element={
              <AboutPage
                navigateTo={navigateTo}
                basketCount={basketCount}
              />
            } />
          </Routes>
        </div>
        <Footer navigateTo={navigateTo} />
      </div>
    </div>
  );
}
