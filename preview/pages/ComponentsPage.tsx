// @ts-nocheck — dev-only component showcase with hand-written mock data;
// the mocks drift from the real (synced) platform types and that is OK here.
// Real theme code is type-checked by `npm run build` / integration CI.
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

// Import all theme components
import Header from '../../src/themes/custom/header';
import Footer from '../../src/themes/custom/footer';
import HeroSection from '../../src/themes/custom/hero-section';
import ShowBannersSection from '../../src/themes/custom/banners-section';
import FeaturedProducts from '../../src/themes/custom/featured-products';
import PopularProducts from '../../src/themes/custom/popular-products';
import TrendingProducts from '../../src/themes/custom/trending-products';
import { AllCategoriesSection } from '../../src/themes/custom/category-slider';
import CategoryList from '../../src/themes/custom/category-list';
import CategoryPage from '../../src/themes/custom/category-page';
import ProductCard from '../../src/themes/custom/product-card';
import SingleProductSection from '../../src/themes/custom/single-product';
import SingleProductWidget from '../../src/themes/custom/single-product-widget';
import SingleProductPage from '../../src/themes/custom/single-product-page';
import ProductTopSection from '../../src/themes/custom/product-top-section';
import ProductDescriptionSection from '../../src/themes/custom/product-description-section';
import BlogList from '../../src/themes/custom/blog-list';
import BlogDetail from '../../src/themes/custom/blog-detail';
import BlogWidget from '../../src/themes/custom/blog-widget';
import VideoContainer from '../../src/themes/custom/video-section';
import FilterProducts from '../../src/themes/custom/filter-products';
import SearchPage from '../../src/themes/custom/search-page';
import ContentEditorWidget from '../../src/themes/custom/content-editor-widget';
import PaddingWidget from '../../src/themes/custom/padding-widget';
import SectionHeader from '../../src/themes/custom/section-header';
import SectionHeaderFilter from '../../src/themes/custom/section-header-filter';

// Import page components
import CartPage from '../../src/themes/custom/cart-page';
import CheckoutPage from '../../src/themes/custom/checkout-page';
import OrderConfirmationPage from '../../src/themes/custom/order-confirmation-page';
import OrderSummary from '../../src/themes/custom/order-summary';

// Import auth components (using named exports)
import { LoginDesign } from '../../src/themes/custom/auth/login-design';
import { RegisterDesign } from '../../src/themes/custom/auth/register-design';

// Import cart and checkout components (using named exports)
import { CartDesign } from '../../src/themes/custom/cart/cart-design';
import { CheckoutDesign } from '../../src/themes/custom/checkout/checkout-design';
import { OrderConfirmationDesign } from '../../src/themes/custom/order-confirmation/order-confirmation-design';

// Import user components
import UserDashboard from '../../src/themes/custom/user-dashboard';
import UserProfile from '../../src/themes/custom/user-profile';
import UserLayout from '../../src/themes/custom/user-layout';

// Import store locator components (using named exports)
import { StoreLocatorDesign } from '../../src/themes/custom/store-locator/store-locator-design';
import { StoreDetailDesign } from '../../src/themes/custom/store-locator/store-detail-design';

// Import special order components (using named exports)
import { PreOrderDesign } from '../../src/themes/custom/pre-order/pre-order-design';
import { RequestOrderDesign } from '../../src/themes/custom/request-order/request-order-design';

// Import page templates (using named exports)
import { HomeDesign } from '../../src/themes/custom/home/home-design';

// Import mock data
import { useImageZoom } from '../../src/hooks/useImageZoom';
import mockProducts from '../mock-data/products.json';
import mockCategories from '../mock-data/categories.json';
import mockCart from '../mock-data/cart.json';
import mockUser from '../mock-data/user.json';

export const ComponentsPage: React.FC = () => {
  const { section } = useParams();
  const [selectedComponent, setSelectedComponent] = useState<string>('');
  // Real zoom engine, so the product-top-section showcase behaves exactly like
  // the storefront (the platform containers wire this the same way).
  const productZoom = useImageZoom();

  // Mock data for components
  const mockSettings = {
    autoplay: false,
    delay: 3000,
    gap: 16,
    containerType: 'container',
    showButton: true,
    objectFit: 'cover'
  };

  const mockHeroImages = [
    {
      image: 'https://via.placeholder.com/1200x400/3b82f6/ffffff?text=Hero+Banner+1',
      title: 'Summer Collection',
      description: 'Discover the latest trends',
      link: { url: '#', urlType: 'custom', hyperLinkText: 'Shop Now' }
    },
    {
      image: 'https://via.placeholder.com/1200x400/10b981/ffffff?text=Hero+Banner+2', 
      title: 'New Arrivals',
      description: 'Fresh products just in',
      link: { url: '#', urlType: 'custom', hyperLinkText: 'Explore' }
    }
  ];

  const mockBanners = [
    {
      image: 'https://via.placeholder.com/400x200/f59e0b/ffffff?text=Banner+1',
      title: 'Special Offer',
      description: 'Limited time deal',
      link: { url: '#', urlType: 'custom', hyperLinkText: 'Get Deal' }
    },
    {
      image: 'https://via.placeholder.com/400x200/ef4444/ffffff?text=Banner+2',
      title: 'Free Shipping', 
      description: 'On orders over $50',
      link: { url: '#', urlType: 'custom', hyperLinkText: 'Shop Now' }
    }
  ];

  const mockStore = {
    id: 1,
    name: 'Downtown Store',
    address: '123 Main Street, City, State 12345',
    phone: '+1-234-567-8900',
    email: 'store@example.com',
    openTime: '9:00 AM - 9:00 PM',
    lat: 40.7128,
    lng: -74.0060,
    description: 'Our flagship store in the heart of downtown'
  };

  const mockOrder = {
    id: 1,
    orderNumber: 'ORD-2024-001',
    name: 'Sample Order',
    quantity: 2,
    price: 99.99,
    totalAmount: 199.98,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2024-01-15',
    items: mockCart.items,
    shippingAddress: mockUser.addresses[0],
    deliveryCharge: 10.00,
    discountAmount: 5.00,
    taxAmount: 15.00
  };

  // Additional mock data for new components
  const mockProduct = {
    id: 1,
    name: 'Sample Product',
    slug: 'sample-product',
    shortDescription: '<p>This is a sample product description with HTML content.</p>',
    description: '<div><h3>Product Features</h3><ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul></div>',
    thumbnail: 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Product+Image',
    gallery: [
      'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Image+1',
      'https://via.placeholder.com/400x400/10b981/ffffff?text=Image+2',
      'https://via.placeholder.com/400x400/f59e0b/ffffff?text=Image+3'
    ],
    price: 99.99,
    originalPrice: 129.99,
    brand: {
      name: 'Sample Brand',
      logo: 'https://via.placeholder.com/100x40/666666/ffffff?text=Brand'
    },
    category: {
      id: 1,
      name: 'Electronics',
      slug: 'electronics'
    },
    review: {
      avgRating: 4.5,
      totalReview: 25
    },
    warranty: '1 Year Limited Warranty',
    inStock: true,
    stockQuantity: 15,
    sku: {
      id: 1,
      price: 99.99,
      discountedPrice: 89.99,
      stockQuantity: 15,
      attributes: []
    },
    attributes: [
      {
        key: 'Color',
        options: ['Red', 'Blue', 'Green'],
        types: ['text', 'text', 'text']
      },
      {
        key: 'Size',
        options: ['Small', 'Medium', 'Large'],
        types: ['text', 'text', 'text']
      }
    ],
    skus: [
      {
        id: 1,
        price: 99.99,
        discountedPrice: 89.99,
        stockQuantity: 15,
        attributes: []
      }
    ]
  };

  const mockCartItems = [
    {
      id: 1,
      quantity: 2,
      totalPrice: 199.98,
      product: mockProduct,
      sku: mockProduct.sku,
      status: 'active'
    }
  ];

  const mockAddresses = [
    {
      id: 1,
      name: 'John Doe',
      address: '123 Main Street, Apt 4B',
      city: { name: 'New York' },
      postalCode: '10001',
      phone: '+1-234-567-8900',
      isDefault: true
    }
  ];

  const mockPaymentGateways = [
    {
      id: 1,
      name: 'PayPal',
      image: 'https://via.placeholder.com/60x20/0070ba/ffffff?text=PayPal'
    },
    {
      id: 2,
      name: 'Stripe',
      image: 'https://via.placeholder.com/60x20/635bff/ffffff?text=Stripe'
    }
  ];

  const mockBannersData = [
    {
      id: 1,
      title: 'Summer Sale',
      description: 'Get up to 50% off on all items',
      image: 'https://via.placeholder.com/1200x400/3b82f6/ffffff?text=Summer+Sale',
      cta: 'Shop Now'
    }
  ];

  // Component list organized by category
  const componentCategories = [
    {
      name: 'Layout & Navigation',
      components: [
        { name: 'Header', component: 'header' },
        { name: 'Footer', component: 'footer' },
        { name: 'User Layout', component: 'user-layout' },
        { name: 'Section Header', component: 'section-header' }
      ]
    },
    {
      name: 'Hero & Banners',
      components: [
        { name: 'Hero Section', component: 'hero-section' },
        { name: 'Banners Section', component: 'banners-section' },
        { name: 'Video Section', component: 'video-section' }
      ]
    },
    {
      name: 'Product Components',
      components: [
        { name: 'Product Card', component: 'product-card' },
        { name: 'Featured Products', component: 'featured-products' },
        { name: 'Popular Products', component: 'popular-products' },
        { name: 'Trending Products', component: 'trending-products' },
        { name: 'Filter Products', component: 'filter-products' },
        { name: 'Single Product', component: 'single-product' },
        { name: 'Single Product Widget', component: 'single-product-widget' },
        { name: 'Single Product Page', component: 'single-product-page' },
        { name: 'Product Top Section', component: 'product-top-section' },
        { name: 'Product Description Section', component: 'product-description-section' }
      ]
    },
    {
      name: 'Category & Search',
      components: [
        { name: 'Category Slider', component: 'category-slider' },
        { name: 'Category List', component: 'category-list' },
        { name: 'Category Page', component: 'category-page' },
        { name: 'Search Page', component: 'search-page' },
        { name: 'Section Header Filter', component: 'section-header-filter' }
      ]
    },
    {
      name: 'Blog Components',
      components: [
        { name: 'Blog List', component: 'blog-list' },
        { name: 'Blog Detail', component: 'blog-detail' },
        { name: 'Blog Widget', component: 'blog-widget' }
      ]
    },
    {
      name: 'User & Auth',
      components: [
        { name: 'Login Design', component: 'login-design' },
        { name: 'Register Design', component: 'register-design' },
        { name: 'User Dashboard', component: 'user-dashboard' },
        { name: 'User Profile', component: 'user-profile' }
      ]
    },
    {
      name: 'E-commerce',
      components: [
        { name: 'Cart Design', component: 'cart-design' },
        { name: 'Cart Page', component: 'cart-page' },
        { name: 'Checkout Design', component: 'checkout-design' },
        { name: 'Checkout Page', component: 'checkout-page' },
        { name: 'Order Confirmation', component: 'order-confirmation' },
        { name: 'Order Confirmation Page', component: 'order-confirmation-page' },
        { name: 'Order Summary', component: 'order-summary' },
        { name: 'Pre Order Design', component: 'pre-order-design' },
        { name: 'Request Order Design', component: 'request-order-design' }
      ]
    },
    {
      name: 'Store & Location',
      components: [
        { name: 'Store Locator', component: 'store-locator-design' },
        { name: 'Store Detail', component: 'store-detail-design' }
      ]
    },
    {
      name: 'Utility Components',
      components: [
        { name: 'Content Editor Widget', component: 'content-editor-widget' },
        { name: 'Padding Widget', component: 'padding-widget' }
      ]
    },
    {
      name: 'Page Templates',
      components: [
        { name: 'Home Design', component: 'home-design' }
      ]
    }
  ];

  const renderComponent = (componentName: string) => {
    const commonProps = {
      settings: mockSettings,
      loading: false,
      error: null,
      onProductClick: (slug: string) => console.log('Product clicked:', slug),
      onAddToCart: () => console.log('Add to cart'),
      onBuyNow: () => console.log('Buy now'),
      onCategoryClick: (slug: string) => console.log('Category clicked:', slug),
    };

    try {
      switch (componentName) {
        case 'header':
          return (
            <Header
              menuItems={[
                { name: 'Home', url: '/', submenu: [], type: 'page' },
                { name: 'Products', url: '/products', submenu: [], type: 'page' },
                { name: 'Categories', url: '/categories', submenu: [], type: 'page' }
              ]}
              navItems={[]}
              shopData={{ name: 'Store Name', logo: 'https://via.placeholder.com/150x50' }}
              user={mockUser}
              isLoggedIn={true}
              cartCount={3}
              phoneNumber="+1234567890"
              isMobileMenuOpen={false}
              isSearchOpen={false}
              isUserDropdownOpen={false}
              onMobileMenuToggle={() => {}}
              onSearchToggle={() => {}}
              onUserDropdownToggle={() => {}}
              onLogin={() => {}}
              onLogout={() => {}}
              onCartClick={() => {}}
              onSearch={() => {}}
              onNavigate={() => {}}
              onCall={() => {}}
              onBuyNow={() => {}}
            />
          );

        case 'footer':
          return (
            <Footer
              menuItems={[
                { name: 'About', url: '/about', submenu: [], type: 'page' },
                { name: 'Contact', url: '/contact', submenu: [], type: 'page' },
                { name: 'Privacy', url: '/privacy', submenu: [], type: 'page' }
              ]}
              shopData={{ name: 'Store Name' }}
              socialLinks={[]}
              onSubscribe={() => {}}
              onNavigate={() => {}}
            />
          );

        case 'hero-section':
          return (
            <HeroSection
              images={mockHeroImages}
              settings={mockSettings}
              sectionStyles={{}}
              containerClasses="container mx-auto"
              sectionClasses="hero-section"
              carouselOptions={{}}
              windowWidth={1200}
              onSlideClick={() => {}}
            />
          );

        case 'banners-section':
          return (
            <ShowBannersSection
              banners={mockBanners}
              settings={mockSettings}
              isLandingPage={true}
              gridClasses="grid grid-cols-2 gap-4"
              gridStyle={{}}
              sectionClasses="banners-section"
              onBannerClick={() => {}}
              onBannerButtonClick={() => {}}
            />
          );

        case 'featured-products':
          return (
            <FeaturedProducts
              products={mockProducts.slice(0, 8)}
              loading={false}
              error={null}
              settings={mockSettings}
              isSlider={true}
              containerClasses="container mx-auto"
              sectionClasses="featured-products"
              onProductClick={(product) => console.log('Featured product clicked:', product)}
            />
          );

        case 'popular-products':
          return (
            <PopularProducts
              products={mockProducts.slice(8, 12)}
              loading={false}
              error={null}
              featuredImage="https://via.placeholder.com/500x300/10b981/ffffff?text=Featured+Image"
              featuredImageUrl={{ url: '#', hyperLinkText: 'Learn More' }}
              direction="left"
              layoutClasses="flex"
              imageContainerClasses="w-1/2"
              productsContainerClasses="w-1/2"
              sectionClasses="popular-products"
              settings={mockSettings}
              onFeaturedImageClick={() => {}}
              onProductClick={(product) => console.log('Popular product clicked:', product)}
            />
          );

        case 'trending-products':
          return (
            <TrendingProducts
              products={mockProducts.slice(12, 16)}
              loading={false}
              error={null}
              gridClasses="grid grid-cols-4 gap-4"
              gridStyle={{}}
              sectionClasses="trending-products"
              settings={{...mockSettings, col: 4, showButton: true, objectFit: 'cover', gap: 16, containerType: 'container'}}
              onProductClick={(product) => console.log('Trending product clicked:', product)}
              onAddToCart={(product) => console.log('Add to cart:', product)}
            />
          );

        case 'category-slider':
          return (
            <AllCategoriesSection
              categories={mockCategories}
              loading={false}
              error={null}
              sectionHeader={{ title: 'Shop by Category' }}
              windowWidth={1200}
              settings={mockSettings}
              onCategoryClick={(slug) => console.log('Category clicked:', slug)}
            />
          );

        case 'category-list':
          return (
            <CategoryList
              categories={mockCategories}
              loading={false}
              error={null}
              sectionHeader={{ title: 'All Categories' }}
              windowWidth={1200}
              settings={mockSettings}
              onCategoryClick={(slug) => console.log('Category clicked:', slug)}
            />
          );

        case 'product-card':
          return (
            <div className="grid grid-cols-3 gap-4">
              {mockProducts.slice(0, 3).map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    id: product.id.toString(),
                    name: product.name,
                    slug: product.slug,
                    thumbnail: product.image,
                    brandName: product.brand,
                    review: { avgRating: 4.5, totalReview: 25 }
                  }}
                  type="md"
                  cart={true}
                  wishlist={true}
                  isOnCart={false}
                  outOfStock={!product.inStock}
                  isHighQuantity={false}
                  isOutOfStock={!product.inStock}
                  discountText="20% OFF"
                  productUrl={`/product/${product.slug}`}
                  prices={{ price: product.price, previousPrice: product.originalPrice || product.price }}
                  onProductClick={() => console.log('Product clicked:', product.name)}
                  onAddToCart={() => console.log('Add to cart:', product.name)}
                  onBuyNow={() => console.log('Buy now:', product.name)}
                  onAddToWishlist={() => console.log('Add to wishlist:', product.name)}
                  onRemoveFromWishlist={() => console.log('Remove from wishlist:', product.name)}
                  onQuantityChange={(qty) => console.log('Quantity changed:', qty)}
                />
              ))}
            </div>
          );

        case 'blog-list':
          return (
            <BlogList
              blogs={[
                {
                  id: 1,
                  title: 'How to Style Your Home',
                  excerpt: 'Learn the latest trends in home decoration',
                  image: 'https://via.placeholder.com/300x200',
                  slug: 'style-your-home',
                  publishedAt: '2024-01-15',
                  author: 'Design Team',
                  readTime: '5 min read'
                },
                {
                  id: 2, 
                  title: 'Product Care Guide',
                  excerpt: 'Tips for maintaining your products',
                  image: 'https://via.placeholder.com/300x200',
                  slug: 'product-care-guide',
                  publishedAt: '2024-01-10',
                  author: 'Care Team',
                  readTime: '3 min read'
                }
              ]}
              loading={false}
              error={null}
              totalResults={2}
              currentPage={1}
              totalPages={1}
              settings={mockSettings}
              onBlogClick={(slug) => console.log('Blog clicked:', slug)}
              onPageChange={(page) => console.log('Page changed:', page)}
            />
          );

        case 'login-design':
          return (
            <div className="max-w-md mx-auto">
              <LoginDesign
                onLogin={async (data) => console.log('Login:', data)}
                onForgotPassword={() => console.log('Forgot password')}
                onRegisterClick={() => console.log('Go to register')}
                loading={false}
                error={null}
              />
            </div>
          );

        case 'register-design':
          return (
            <div className="max-w-md mx-auto">
              <RegisterDesign
                onRegister={async (data) => console.log('Register:', data)}
                onLoginClick={() => console.log('Go to login')}
                loading={false}
                error={null}
              />
            </div>
          );

        case 'cart-design':
          return (
            <CartDesign
              items={mockCart.items}
              loading={false}
              error={null}
              onUpdateQuantity={(id, qty) => console.log('Update quantity:', id, qty)}
              onRemoveItem={(id) => console.log('Remove item:', id)}
              onProceedToCheckout={() => console.log('Proceed to checkout')}
              onClearCart={() => console.log('Clear cart')}
              onContinueShopping={() => console.log('Continue shopping')}
            />
          );

        case 'user-dashboard':
          return (
            <UserDashboard
              user={mockUser}
              stats={{
                totalOrders: 12,
                pendingOrders: 2,
                completedOrders: 10,
                cancelledOrders: 0,
                totalSpent: 1250.50,
                rewardPoints: 125,
                wishlistCount: 8,
                cartCount: 3
              }}
              recentOrders={[mockOrder]}
              loading={false}
              error={null}
            />
          );

        case 'store-locator-design':
          return (
            <StoreLocatorDesign
              stores={[mockStore]}
              selectedStore={null}
              loading={false}
              error={null}
              userLocation={null}
              onStoreSelect={(store) => console.log('Store selected:', store)}
              onLocationRequest={() => console.log('Location requested')}
              onDirections={(store) => console.log('Get directions:', store)}
            />
          );

        case 'section-header':
          return (
            <SectionHeader
              title="Sample Section Title"
              subtitle="This is a sample subtitle for the section"
              showViewAll={true}
              onViewAllClick={() => console.log('View all clicked')}
            />
          );

        case 'single-product-page':
          return (
            <SingleProductPage
              product={mockProduct}
              selectedSku={mockProduct.sku}
              quantity={1}
              selectedAttributes={[]}
              prices={{ price: mockProduct.price, previousPrice: mockProduct.originalPrice || mockProduct.price }}
              isOutOfStock={false}
              isPreOrder={false}
              isLoading={false}
              cartLoading={false}
              error={null}
              sectionClasses="single-product-page-preview"
              onAddToCart={() => console.log('Add to cart')}
              onBuyNow={() => console.log('Buy now')}
              onAttributeSelect={() => console.log('Attribute selected')}
              onQuantityChange={(qty) => console.log('Quantity changed:', qty)}
              onImageClick={() => console.log('Image clicked')}
              onShare={() => console.log('Share clicked')}
              onNotifyMe={() => console.log('Notify me clicked')}
            />
          );

        case 'product-top-section':
          return (
            <ProductTopSection
              product={mockProduct}
              selectedSku={mockProduct.sku}
              quantity={1}
              selectedAttributes={[]}
              attributes={mockProduct.attributes}
              images={mockProduct.gallery}
              activeImage={mockProduct.thumbnail}
              activeImageIndex={0}
              breadcrumb={[
                { name: 'Home', link: '/' },
                { name: 'Electronics', link: '/category/electronics' },
                { name: mockProduct.name, link: `/product/${mockProduct.slug}` }
              ]}
              prices={{ price: mockProduct.price, previousPrice: mockProduct.originalPrice || mockProduct.price }}
              isOutOfStock={false}
              isPreOrder={false}
              cartLoading={false}
              showZoom={productZoom.active}
              showVariationError={false}
              containerHeight={productZoom.containerHeight}
              hoverPos={productZoom.hoverPos}
              zoom={productZoom}
              invalidOptions={[]}
              existsInCart={false}
              attributeSelectMessage=""
              sectionClasses="product-top-section-preview"
              containerRef={productZoom.containerRef}
              onAddToCart={() => console.log('Add to cart')}
              onBuyNow={() => console.log('Buy now')}
              onAttributeSelect={() => console.log('Attribute selected')}
              onQuantityChange={(qty) => console.log('Quantity changed:', qty)}
              onImageSelect={(index) => console.log('Image selected:', index)}
              onMouseMove={productZoom.onMouseMove}
              onMouseEnter={productZoom.onMouseEnter}
              onMouseLeave={productZoom.onMouseLeave}
              onShare={() => console.log('Share clicked')}
              onNotifyMe={() => console.log('Notify me clicked')}
            />
          );

        case 'product-description-section':
          return (
            <ProductDescriptionSection
              product={mockProduct}
            />
          );

        case 'cart-page':
          return (
            <CartPage
              cartItems={mockCartItems}
              cartCount={2}
              subtotal={199.98}
              shippingCharge={10.00}
              discount={5.00}
              totalAmount={204.98}
              isLoading={false}
              isEmpty={false}
              error={null}
              updateItemQuantity={async (id, qty) => console.log('Update quantity:', id, qty)}
              removeItemFromCart={async (id) => console.log('Remove item:', id)}
              clearCart={async () => console.log('Clear cart')}
              onProceedToCheckout={() => console.log('Proceed to checkout')}
              onContinueShopping={() => console.log('Continue shopping')}
              refreshCart={async () => console.log('Refresh cart')}
              clearError={() => console.log('Clear error')}
            />
          );

        case 'checkout-page':
          return (
            <CheckoutPage
              cartItems={mockCartItems}
              subtotal={199.98}
              isEmpty={false}
              addresses={mockAddresses}
              selectedAddress={mockAddresses[0]}
              addressesLoading={false}
              paymentType={'COD' as any}
              paymentGateways={mockPaymentGateways}
              selectedGateway={mockPaymentGateways[0]}
              couponCode={undefined}
              couponDiscount={0}
              shippingCharge={10.00}
              discount={5.00}
              taxAmount={15.00}
              totalAmount={219.98}
              notes={undefined}
              isCreatingOrder={false}
              canProceedToPayment={true}
              error={null}
              setShippingAddress={(addr) => console.log('Set address:', addr)}
              setPaymentType={(type) => console.log('Set payment type:', type)}
              setPaymentGateway={(gateway) => console.log('Set gateway:', gateway)}
              applyCouponCode={async (code) => ({ success: true, message: 'Coupon applied' })}
              removeCoupon={() => console.log('Remove coupon')}
              setNotes={(notes) => console.log('Set notes:', notes)}
              createOrder={async (data) => ({ success: true })}
              onBackToCart={() => console.log('Back to cart')}
              clearError={() => console.log('Clear error')}
            />
          );

        case 'order-confirmation-page':
          return (
            <OrderConfirmationPage
              order={mockOrder}
              loading={false}
              error={null}
              onContinueShopping={() => console.log('Continue shopping')}
              onTrackOrder={() => console.log('Track order')}
              onPrintInvoice={() => console.log('Print invoice')}
            />
          );

        case 'order-summary':
          return (
            <OrderSummary
              subtotal={199.98}
              shippingCharge={10.00}
              discount={5.00}
              taxAmount={15.00}
              totalAmount={219.98}
              couponDiscount={0}
              items={mockCartItems}
            />
          );

        case 'category-page':
          return (
            <CategoryPage
              category={{
                id: 1,
                name: 'Electronics',
                slug: 'electronics',
                description: '<p>Discover the latest electronic gadgets and devices.</p>',
                logo: 'https://via.placeholder.com/100x100/3b82f6/ffffff?text=Electronics'
              }}
              subcategories={[
                {
                  id: 2,
                  name: 'Smartphones',
                  slug: 'smartphones',
                  logo: 'https://via.placeholder.com/60x60/10b981/ffffff?text=Phone'
                },
                {
                  id: 3,
                  name: 'Laptops',
                  slug: 'laptops', 
                  logo: 'https://via.placeholder.com/60x60/f59e0b/ffffff?text=Laptop'
                }
              ]}
              products={mockProducts.slice(0, 8).map(p => ({
                p_id: p.id.toString(),
                name: p.name,
                slug: p.slug,
                thumbnail: p.image,
                price: p.price,
                discounted_price: p.originalPrice || p.price
              }))}
              totalProducts={24}
              productsLoading={false}
              brands={[
                { id: 1, name: 'Apple', slug: 'apple' },
                { id: 2, name: 'Samsung', slug: 'samsung' }
              ]}
              attributes={{}}
              categoryLoading={false}
              error={null}
              onFilterChange={(filters) => console.log('Filters changed:', filters)}
              onProductLoadMore={(page) => console.log('Load more page:', page)}
              onBreadcrumbClick={(path) => console.log('Breadcrumb clicked:', path)}
              activeFilters={{}}
              metaData={{}}
            />
          );

        case 'home-design':
          return (
            <HomeDesign
              banners={mockBannersData}
              featuredProducts={mockProducts.slice(0, 8)}
              categories={mockCategories.slice(0, 6)}
              currentBannerIndex={0}
              isLoading={false}
              onBannerNavigation={(index) => console.log('Banner navigation:', index)}
              onBannerClick={(banner) => console.log('Banner clicked:', banner)}
              onProductClick={(product) => console.log('Product clicked:', product)}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onViewAllProducts={() => console.log('View all products')}
              onViewAllCategories={() => console.log('View all categories')}
              onAddToCart={(productId) => console.log('Add to cart:', productId)}
              onWishlistToggle={(productId) => console.log('Wishlist toggle:', productId)}
            />
          );

        case 'blog-detail':
          return (
            <BlogDetail
              blog={{
                id: 1,
                title: 'How to Style Your Home for the Holidays',
                content: '<div><p>Welcome to our comprehensive guide on holiday home styling. In this post, we\'ll explore various techniques...</p><h3>Key Styling Tips</h3><ul><li>Use warm lighting</li><li>Add seasonal colors</li><li>Create cozy spaces</li></ul></div>',
                excerpt: 'Learn the latest trends in holiday home decoration',
                image: 'https://via.placeholder.com/800x400/3b82f6/ffffff?text=Blog+Image',
                slug: 'holiday-home-styling',
                publishedAt: '2024-01-15',
                author: 'Design Team',
                readTime: '5 min read',
                tags: ['home', 'decoration', 'holiday']
              }}
              loading={false}
              error={null}
              relatedBlogs={[
                {
                  id: 2,
                  title: 'Winter Decoration Ideas',
                  excerpt: 'Cozy up your space for winter',
                  image: 'https://via.placeholder.com/300x200',
                  slug: 'winter-decoration-ideas',
                  publishedAt: '2024-01-10',
                  author: 'Style Team',
                  readTime: '3 min read'
                }
              ]}
              onRelatedBlogClick={(slug) => console.log('Related blog clicked:', slug)}
              onTagClick={(tag) => console.log('Tag clicked:', tag)}
              onShare={() => console.log('Share clicked')}
            />
          );

        case 'blog-widget':
          return (
            <BlogWidget
              blogs={[
                {
                  id: 1,
                  title: 'Latest Design Trends',
                  excerpt: 'Discover what\'s trending in design this season',
                  image: 'https://via.placeholder.com/200x150/3b82f6/ffffff?text=Design+Trends',
                  slug: 'latest-design-trends',
                  publishedAt: '2024-01-15',
                  author: 'Design Team',
                  readTime: '5 min read'
                },
                {
                  id: 2,
                  title: 'Home Organization Tips',
                  excerpt: 'Keep your home tidy and organized with these simple tips',
                  image: 'https://via.placeholder.com/200x150/10b981/ffffff?text=Organization',
                  slug: 'home-organization-tips',
                  publishedAt: '2024-01-12',
                  author: 'Lifestyle Team',
                  readTime: '3 min read'
                }
              ]}
              title="Recent Posts"
              showDate={true}
              showExcerpt={true}
              maxItems={3}
              loading={false}
              error={null}
              onBlogClick={(slug) => console.log('Blog clicked:', slug)}
            />
          );

        case 'checkout-design':
          return (
            <CheckoutDesign
              cartItems={mockCartItems}
              subtotal={199.98}
              addresses={mockAddresses}
              selectedAddress={mockAddresses[0]}
              addressesLoading={false}
              paymentType={'COD' as any}
              paymentGateways={mockPaymentGateways}
              selectedGateway={mockPaymentGateways[0]}
              couponCode={undefined}
              couponDiscount={0}
              shippingCharge={10.00}
              discount={5.00}
              taxAmount={15.00}
              totalAmount={219.98}
              notes={undefined}
              isCreatingOrder={false}
              canProceedToPayment={true}
              error={null}
              onShippingAddressSelect={(addr) => console.log('Set address:', addr)}
              onPaymentTypeSelect={(type) => console.log('Set payment type:', type)}
              onPaymentGatewaySelect={(gateway) => console.log('Set gateway:', gateway)}
              onCouponApply={async (code) => ({ success: true, message: 'Coupon applied' })}
              onCouponRemove={() => console.log('Remove coupon')}
              onNotesChange={(notes) => console.log('Set notes:', notes)}
              onOrderCreate={async (data) => ({ success: true })}
              onBackToCart={() => console.log('Back to cart')}
            />
          );

        case 'content-editor-widget':
          return (
            <ContentEditorWidget
              content="<h2>Sample Content</h2><p>This is sample HTML content that can be edited. You can add <strong>bold text</strong>, <em>italics</em>, and <a href='#'>links</a>.</p><ul><li>List item 1</li><li>List item 2</li></ul>"
              editable={false}
              placeholder="Enter your content here..."
              className="min-h-32"
              onChange={(content) => console.log('Content changed:', content)}
            />
          );

        case 'filter-products':
          return (
            <FilterProducts
              products={mockProducts.slice(0, 6)}
              categories={mockCategories}
              loading={false}
              error={null}
              totalResults={mockProducts.length}
              currentPage={1}
              totalPages={3}
              filters={{
                category: '',
                priceMin: '',
                priceMax: '',
                search: ''
              }}
              settings={mockSettings}
              onFilterChange={(filters) => console.log('Filters changed:', filters)}
              onProductClick={(product) => console.log('Product clicked:', product)}
              onPageChange={(page) => console.log('Page changed:', page)}
              onSortChange={(sort) => console.log('Sort changed:', sort)}
              onClearFilters={() => console.log('Clear filters')}
            />
          );

        case 'order-confirmation':
          return (
            <OrderConfirmationDesign
              order={mockOrder}
              loading={false}
              error={null}
              onContinueShopping={() => console.log('Continue shopping')}
              onTrackOrder={() => console.log('Track order')}
              onPrintInvoice={() => console.log('Print invoice')}
            />
          );

        case 'order-confirmation-design':
          return (
            <OrderConfirmationDesign
              order={mockOrder}
              loading={false}
              error={null}
              onContinueShopping={() => console.log('Continue shopping')}
              onTrackOrder={() => console.log('Track order')}
              onPrintInvoice={() => console.log('Print invoice')}
            />
          );

        case 'padding-widget':
          return (
            <div className="border-2 border-dashed border-gray-300 p-4">
              <PaddingWidget
                paddingTop={20}
                paddingBottom={20}
                paddingLeft={16}
                paddingRight={16}
                children={
                  <div className="bg-blue-100 p-4 rounded text-center">
                    <h3 className="text-lg font-semibold mb-2">Content with Padding</h3>
                    <p>This content is wrapped with the PaddingWidget component.</p>
                  </div>
                }
              />
            </div>
          );

        case 'pre-order-design':
          return (
            <PreOrderDesign
              product={mockProduct}
              selectedSku={mockProduct.sku}
              quantity={1}
              selectedAttributes={[]}
              prices={{ price: mockProduct.price, previousPrice: mockProduct.originalPrice || mockProduct.price }}
              isLoading={false}
              onPreOrder={() => console.log('Pre-order clicked')}
              onAttributeSelect={() => console.log('Attribute selected')}
              onQuantityChange={(qty) => console.log('Quantity changed:', qty)}
              onNotifyMe={() => console.log('Notify me clicked')}
            />
          );

        case 'request-order-design':
          return (
            <RequestOrderDesign
              product={mockProduct}
              isLoading={false}
              onRequestOrder={(data) => console.log('Request order:', data)}
            />
          );

        case 'search-page':
          return (
            <SearchPage
              query="sample search"
              products={mockProducts.slice(0, 4)}
              categories={mockCategories.slice(0, 3)}
              totalResults={15}
              currentPage={1}
              totalPages={4}
              loading={false}
              error={null}
              suggestions={['electronics', 'smartphones', 'laptops']}
              onSearch={(query) => console.log('Search:', query)}
              onProductClick={(product) => console.log('Product clicked:', product)}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onPageChange={(page) => console.log('Page changed:', page)}
              onSuggestionClick={(suggestion) => console.log('Suggestion clicked:', suggestion)}
            />
          );

        case 'section-header-filter':
          return (
            <SectionHeaderFilter
              title="Products"
              totalCount={mockProducts.length}
              showFilter={true}
              showSort={true}
              filters={[
                { key: 'category', label: 'Category', options: mockCategories.map(cat => ({ label: cat.name, value: cat.slug })) },
                { key: 'price', label: 'Price Range', type: 'range', min: 0, max: 500 }
              ]}
              sortOptions={[
                { label: 'Newest', value: 'newest' },
                { label: 'Price: Low to High', value: 'price-asc' },
                { label: 'Price: High to Low', value: 'price-desc' }
              ]}
              activeFilters={{}}
              activeSort="newest"
              viewMode="grid"
              onFilterChange={(filters) => console.log('Filters changed:', filters)}
              onSortChange={(sort) => console.log('Sort changed:', sort)}
              onViewModeChange={(mode) => console.log('View mode changed:', mode)}
              onClearFilters={() => console.log('Clear filters')}
            />
          );

        case 'single-product':
          return (
            <SingleProductSection
              product={mockProduct}
              loading={false}
              error={null}
              quantity={1}
              selectedAttributes={[]}
              onAddToCart={() => console.log('Add to cart')}
              onBuyNow={() => console.log('Buy now')}
              onAttributeSelect={() => console.log('Attribute selected')}
              onQuantityChange={(qty) => console.log('Quantity changed:', qty)}
              onImageClick={() => console.log('Image clicked')}
            />
          );

        case 'single-product-widget':
          return (
            <SingleProductWidget
              product={mockProduct}
              showPrice={true}
              showDescription={true}
              showAddToCart={true}
              compact={false}
              loading={false}
              error={null}
              onProductClick={() => console.log('Product clicked')}
              onAddToCart={() => console.log('Add to cart')}
              onBuyNow={() => console.log('Buy now')}
            />
          );

        case 'store-detail-design':
          return (
            <StoreDetailDesign
              store={mockStore}
              loading={false}
              error={null}
              onDirections={() => console.log('Get directions')}
              onCall={() => console.log('Call store')}
              onEmail={() => console.log('Email store')}
              onBack={() => console.log('Back to stores')}
            />
          );

        case 'user-layout':
          return (
            <UserLayout
              user={mockUser}
              activeSection="dashboard"
              children={
                <div className="p-6 bg-white rounded-lg">
                  <h2 className="text-xl font-semibold mb-4">Dashboard Content</h2>
                  <p>This is sample content wrapped in the UserLayout component.</p>
                </div>
              }
              onSectionChange={(section) => console.log('Section changed:', section)}
              onLogout={() => console.log('Logout')}
            />
          );

        case 'user-profile':
          return (
            <UserProfile
              user={mockUser}
              loading={false}
              error={null}
              isEditing={false}
              onUpdateProfile={(data) => console.log('Update profile:', data)}
              onChangePassword={(data) => console.log('Change password:', data)}
              onUpdateAddress={(data) => console.log('Update address:', data)}
              onDeleteAddress={(id) => console.log('Delete address:', id)}
              onToggleEdit={() => console.log('Toggle edit mode')}
              onCancel={() => console.log('Cancel editing')}
            />
          );

        case 'video-section':
          return (
            <VideoContainer
              videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Sample Video Section"
              description="This is a sample video section with embedded content"
              settings={mockSettings}
              containerClasses="container mx-auto"
              sectionClasses="video-section"
              onVideoPlay={() => console.log('Video played')}
            />
          );

        default:
          return (
            <div className="text-center py-8">
              <h3 className="text-lg font-semibold mb-2">Component Preview</h3>
              <p className="text-gray-600">Select a component from the list to preview it</p>
              <p className="text-sm text-gray-500 mt-2">Component: {componentName}</p>
            </div>
          );
      }
    } catch (error) {
      return (
        <div className="text-center py-8 text-red-600">
          <h3 className="text-lg font-semibold mb-2">Error rendering component</h3>
          <p className="text-sm">{(error as Error).message}</p>
        </div>
      );
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Theme Component Library</h1>
        <p className="text-gray-600">
          Preview all available theme components with live data and interactions
        </p>
      </div>

      {!section && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Component Categories Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <h2 className="text-xl font-semibold mb-4">Components</h2>
              <div className="space-y-4">
                {componentCategories.map((category) => (
                  <div key={category.name}>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                      {category.name}
                    </h3>
                    <ul className="space-y-1">
                      {category.components.map((comp) => (
                        <li key={comp.component}>
                          <button
                            onClick={() => setSelectedComponent(comp.component)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                              selectedComponent === comp.component
                                ? 'bg-blue-100 text-blue-700 font-medium'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {comp.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Component Preview */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-gray-200 min-h-96">
              <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="text-lg font-semibold">
                  {selectedComponent ? 
                    componentCategories
                      .flatMap(cat => cat.components)
                      .find(comp => comp.component === selectedComponent)?.name || 'Component Preview'
                    : 'Component Preview'
                  }
                </h3>
              </div>
              <div className="p-6">
                {renderComponent(selectedComponent)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section-specific views */}
      {section === 'all' && (
        <div className="space-y-8">
          {componentCategories.map((category) => (
            <div key={category.name}>
              <h2 className="text-2xl font-semibold mb-4">{category.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.components.map((comp) => (
                  <div key={comp.component} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                      <h3 className="font-medium">{comp.name}</h3>
                    </div>
                    <div className="p-4">
                      {renderComponent(comp.component)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};