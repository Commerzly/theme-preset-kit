// @ts-nocheck — dev-only component showcase with hand-written mock data;
// the mocks drift from the real (synced) platform types and that is OK here.
// Real theme code is type-checked by `npm run build` / integration CI.
import React from 'react';

// Import theme components
import Header from '../../src/themes/custom/header';
import Footer from '../../src/themes/custom/footer'; 
import HeroSection from '../../src/themes/custom/hero-section';
import ShowBannersSection from '../../src/themes/custom/banners-section';
import FeaturedProducts from '../../src/themes/custom/featured-products';
import PopularProducts from '../../src/themes/custom/popular-products';
import TrendingProducts from '../../src/themes/custom/trending-products';
import { AllCategoriesSection } from '../../src/themes/custom/category-slider';
import BlogWidget from '../../src/themes/custom/blog-widget';

// Import mock data
import mockProducts from '../mock-data/products.json';
import mockCategories from '../mock-data/categories.json';
import mockUser from '../mock-data/user.json';

export const HomePage: React.FC = () => {
  // Mock data for components
  const mockSettings = {
    autoplay: true,
    delay: 4000,
    gap: 16,
    containerType: 'container',
    showButton: true,
    objectFit: 'cover'
  };

  const mockHeroImages = [
    {
      image: 'https://placehold.co/1200x400/3b82f6/ffffff?text=Summer+Collection+2024',
      title: 'Summer Collection 2024',
      description: 'Discover the latest trends and exclusive deals',
      link: { url: '/products', urlType: 'custom', hyperLinkText: 'Shop Now' }
    },
    {
      image: 'https://placehold.co/1200x400/10b981/ffffff?text=New+Arrivals',
      title: 'New Arrivals',
      description: 'Fresh products just landed in our store',
      link: { url: '/new-arrivals', urlType: 'custom', hyperLinkText: 'Explore' }
    },
    {
      image: 'https://placehold.co/1200x400/f59e0b/ffffff?text=Free+Shipping',
      title: 'Free Shipping Weekend',
      description: 'Free delivery on all orders this weekend',
      link: { url: '/free-shipping', urlType: 'custom', hyperLinkText: 'Learn More' }
    }
  ];

  const mockBanners = [
    {
      image: 'https://placehold.co/400x200/ef4444/ffffff?text=Flash+Sale',
      title: 'Flash Sale',
      description: 'Up to 70% off selected items',
      link: { url: '/flash-sale', urlType: 'custom', hyperLinkText: 'Shop Sale' }
    },
    {
      image: 'https://placehold.co/400x200/8b5cf6/ffffff?text=Premium+Collection',
      title: 'Premium Collection',
      description: 'Luxury products for discerning customers',
      link: { url: '/premium', urlType: 'custom', hyperLinkText: 'View Collection' }
    },
    {
      image: 'https://placehold.co/400x200/06b6d4/ffffff?text=Tech+Gadgets',
      title: 'Tech Gadgets',
      description: 'Latest technology at great prices',
      link: { url: '/tech', urlType: 'custom', hyperLinkText: 'Browse Tech' }
    },
    {
      image: 'https://placehold.co/400x200/84cc16/ffffff?text=Eco+Friendly',
      title: 'Eco Friendly',
      description: 'Sustainable products for a better world',
      link: { url: '/eco', urlType: 'custom', hyperLinkText: 'Go Green' }
    }
  ];

  return (
    <div className="home-page min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        menuItems={[
          { name: 'Home', url: '/', submenu: [], type: 'page' },
          { name: 'Products', url: '/products', submenu: [
            { name: 'Electronics', url: '/electronics', submenu: [], type: 'category' },
            { name: 'Clothing', url: '/clothing', submenu: [], type: 'category' },
            { name: 'Home & Garden', url: '/home-garden', submenu: [], type: 'category' }
          ], type: 'page' },
          { name: 'Categories', url: '/categories', submenu: [], type: 'page' },
          { name: 'Blog', url: '/blog', submenu: [], type: 'page' },
          { name: 'Contact', url: '/contact', submenu: [], type: 'page' }
        ]}
        navItems={[
          { name: 'Sale', url: '/sale', submenu: [], type: 'page' },
          { name: 'New', url: '/new', submenu: [], type: 'page' }
        ]}
        shopData={{ 
          name: 'Theme Preview Store', 
          logo: 'https://placehold.co/150x50/3b82f6/ffffff?text=LOGO' 
        }}
        user={mockUser}
        isLoggedIn={true}
        cartCount={3}
        phoneNumber="+1-234-567-8900"
        isMobileMenuOpen={false}
        isSearchOpen={false}
        isUserDropdownOpen={false}
        onMobileMenuToggle={() => console.log('Toggle mobile menu')}
        onSearchToggle={() => console.log('Toggle search')}
        onUserDropdownToggle={() => console.log('Toggle user dropdown')}
        onLogin={() => console.log('Login clicked')}
        onLogout={() => console.log('Logout clicked')}
        onCartClick={() => console.log('Cart clicked')}
        onSearch={(query) => console.log('Search:', query)}
        onNavigate={(path) => console.log('Navigate:', path)}
        onCall={(phone) => console.log('Call:', phone)}
        onBuyNow={() => console.log('Buy now clicked')}
      />

      {/* Hero Section */}
      <HeroSection
        images={mockHeroImages}
        settings={{
          ...mockSettings,
          width: 1200,
          height: 400,
          containerType: 'full',
          autoplay: true,
          autoplayDelay: 5000,
          showPagination: true,
          showNavigation: true
        }}
        sectionStyles={{}}
        containerClasses="container mx-auto"
        sectionClasses="hero-section"
        carouselOptions={{
          slidesPerView: 1,
          spaceBetween: 0,
          loop: true,
          autoplay: { delay: 5000 },
          pagination: { clickable: true },
          navigation: { enabled: true }
        }}
        windowWidth={1200}
        onSlideClick={(image) => console.log('Hero slide clicked:', image)}
      />

      {/* Categories Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
          <AllCategoriesSection
            categories={mockCategories}
            loading={false}
            error={null}
            sectionHeader={{ title: 'Shop by Category' }}
            windowWidth={1200}
            settings={mockSettings}
            onCategoryClick={(slug) => console.log('Category clicked:', slug)}
          />
        </div>
      </section>

      {/* Banners Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <ShowBannersSection
            banners={mockBanners}
            settings={{
              ...mockSettings,
              col: 4,
              width: 300,
              height: 200,
              gap: 16,
              containerType: 'container'
            }}
            isLandingPage={true}
            gridClasses="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            gridStyle={{}}
            sectionClasses="banners-section"
            onBannerClick={(banner) => console.log('Banner clicked:', banner)}
            onBannerButtonClick={(banner) => console.log('Banner button clicked:', banner)}
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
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
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <PopularProducts
            products={mockProducts.slice(8, 12)}
            loading={false}
            error={null}
            featuredImage="https://placehold.co/500x300/10b981/ffffff?text=Popular+Products+Featured+Image"
            featuredImageUrl={{ 
              url: '/popular', 
              urlType: 'custom', 
              hyperLinkText: 'View All Popular Products' 
            }}
            direction="left"
            layoutClasses="flex items-center gap-8"
            imageContainerClasses="w-1/2"
            productsContainerClasses="w-1/2"
            sectionClasses="popular-products"
            settings={mockSettings}
            onFeaturedImageClick={() => console.log('Popular products featured image clicked')}
            onProductClick={(product) => console.log('Popular product clicked:', product)}
          />
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Trending Now</h2>
          <TrendingProducts
            products={mockProducts.slice(12, 16)}
            loading={false}
            error={null}
            gridClasses="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            gridStyle={{}}
            sectionClasses="trending-products"
            settings={{
              ...mockSettings,
              col: 4,
              showButton: true,
              objectFit: 'cover',
              gap: 24,
              containerType: 'container'
            }}
            onProductClick={(product) => console.log('Trending product clicked:', product)}
            onAddToCart={(product) => console.log('Add trending product to cart:', product)}
          />
        </div>
      </section>

      {/* Blog Widget */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Latest Blog Posts</h2>
          <BlogWidget
            blogs={[
              {
                id: 1,
                title: 'How to Choose the Perfect Product',
                excerpt: 'A comprehensive guide to finding exactly what you need',
                featuredImage: 'https://placehold.co/300x200/3b82f6/ffffff?text=Blog+1',
                slug: 'choose-perfect-product',
                publishedAt: '2024-01-15',
                createdAt: '2024-01-15',
                updatedAt: '2024-01-15',
                authorId: 1,
                author: { id: 1, name: 'Product Team', avatar: '' },
                categories: [{ id: 1, name: 'Product Guide', slug: 'product-guide' }],
                tags: [{ id: 1, name: 'Guide', slug: 'guide' }, { id: 2, name: 'Tips', slug: 'tips' }],
                readTime: 5
              },
              {
                id: 2,
                title: 'Styling Tips for Every Season',
                excerpt: 'Stay fashionable year-round with these expert tips',
                featuredImage: 'https://placehold.co/300x200/10b981/ffffff?text=Blog+2',
                slug: 'styling-tips-every-season',
                publishedAt: '2024-01-12',
                createdAt: '2024-01-12',
                updatedAt: '2024-01-12',
                authorId: 2,
                author: { id: 2, name: 'Style Team', avatar: '' },
                categories: [{ id: 2, name: 'Fashion', slug: 'fashion' }],
                tags: [{ id: 3, name: 'Style', slug: 'style' }, { id: 4, name: 'Fashion', slug: 'fashion' }],
                readTime: 7
              },
              {
                id: 3,
                title: 'Care and Maintenance Guide',
                excerpt: 'Keep your products looking new with proper care',
                featuredImage: 'https://placehold.co/300x200/f59e0b/ffffff?text=Blog+3',
                slug: 'care-maintenance-guide',
                publishedAt: '2024-01-10',
                createdAt: '2024-01-10',
                updatedAt: '2024-01-10',
                authorId: 3,
                author: { id: 3, name: 'Care Team', avatar: '' },
                categories: [{ id: 3, name: 'Care', slug: 'care' }],
                tags: [{ id: 5, name: 'Maintenance', slug: 'maintenance' }, { id: 6, name: 'Care', slug: 'care' }],
                readTime: 4
              }
            ]}
            pagination={{
              currentPage: 1,
              totalPages: 1,
              totalPosts: 3,
              hasMore: false
            }}
            config={{
              sectionTitle: 'Latest Blog Posts',
              blogSelection: 'all',
              pagination: 'pages',
              layout: 'container'
            }}
            loading={false}
            loadingMore={false}
            error={null}
            layoutClasses="container mx-auto px-4"
            pageNumbers={[1]}
            onPageChange={(page) => console.log('Page changed:', page)}
            onLoadMore={() => console.log('Load more blogs')}
            onBlogClick={(blog) => console.log('Blog clicked:', blog)}
            onCategoryClick={(category) => console.log('Category clicked:', category)}
            onTagClick={(tag) => console.log('Tag clicked:', tag)}
            formatDate={(dateString) => new Date(dateString).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          />
        </div>
      </section>

      {/* Footer */}
      <Footer
        contactInfo={{
          facebook: 'https://facebook.com',
          twitter: 'https://twitter.com', 
          instagram: 'https://instagram.com',
          linkedin: 'https://linkedin.com',
          phone: '+1-234-567-8900',
          email: 'info@store.com'
        }}
        footerMenu1={[
          { name: 'About Us', url: '/about', type: 'page' },
          { name: 'Contact', url: '/contact', type: 'page' },
          { name: 'Careers', url: '/careers', type: 'page' }
        ]}
        footerMenu2={[
          { name: 'Shipping Info', url: '/shipping', type: 'page' },
          { name: 'Returns', url: '/returns', type: 'page' },
          { name: 'Size Guide', url: '/size-guide', type: 'page' }
        ]}
        footerMenu3={[
          { name: 'Privacy Policy', url: '/privacy', type: 'page' },
          { name: 'Terms of Service', url: '/terms', type: 'page' },
          { name: 'Cookie Policy', url: '/cookies', type: 'page' }
        ]}
        footerSettings={{
          footerTitle1: 'About',
          footerTitle2: 'Support',
          footerTitle3: 'Legal',
          footerText: 'Your trusted online store for quality products.',
          bgColor: '#1f2937'
        }}
        newsletterEmail=""
        isSubscribing={false}
        onSocialLinkClick={(url: string) => console.log('Social link clicked:', url)}
        onPhoneClick={(phone: string) => console.log('Phone clicked:', phone)}
        onEmailClick={(email: string) => console.log('Email clicked:', email)}
        onMenuLinkClick={(type: string, url: string) => console.log('Menu link clicked:', type, url)}
        onNewsletterEmailChange={(email: string) => console.log('Newsletter email changed:', email)}
        onNewsletterSubscribe={() => console.log('Newsletter subscribe')}
        onExternalLinkClick={(url: string) => console.log('External link clicked:', url)}
      />
    </div>
  );
};