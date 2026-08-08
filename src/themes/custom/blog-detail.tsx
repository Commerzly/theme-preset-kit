// themes/default/blog-detail.tsx
import {
	BlogDetailProps,
	Image,
	Link,
	useState, sanitizeHtml} from '../imports';

// Breadcrumb Component
const BlogBreadcrumb = ({ 
  onBack, 
  category, 
  title 
}: { 
  onBack: () => void;
  category?: string;
  title: string;
}) => {
  const breadcrumbs = [
    { name: 'Home', onClick: () => window.location.href = '/' },
    { name: 'Blog', onClick: onBack },
    { name: category || 'Post', onClick: () => {} },
  ];

  return (
    <nav className="breadcrumb flex items-center space-x-2 text-sm text-secondary-400 mb-6">
      {breadcrumbs.map((crumb, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && (
            <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
          <button
            onClick={crumb.onClick}
            className={`hover:text-magenta transition-colors ${
              index === breadcrumbs.length - 1 ? 'text-ink font-bold' : ''
            }`}
          >
            {crumb.name}
          </button>
        </div>
      ))}
    </nav>
  );
};

// Share Buttons Component
const ShareButtons = ({ 
  url, 
  title, 
  description, 
  onShareClick 
}: {
  url: string;
  title: string;
  description: string;
  onShareClick: () => void;
}) => {
  const shareOnFacebook = () => {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const shareOnTwitter = () => {
    const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const shareOnLinkedIn = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url).then(() => {
      alert('Link copied to clipboard!');
    });
  };

  return (
    <div className="share-buttons flex items-center space-x-4">
      <span className="text-sm font-medium text-gray-700">Share:</span>
      
      <button
        onClick={shareOnFacebook}
        className="text-gray-500 hover:text-blue-600 transition-colors"
        aria-label="Share on Facebook"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      </button>
      
      <button
        onClick={shareOnTwitter}
        className="text-gray-500 hover:text-blue-400 transition-colors"
        aria-label="Share on Twitter"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
        </svg>
      </button>
      
      <button
        onClick={shareOnLinkedIn}
        className="text-gray-500 hover:text-blue-700 transition-colors"
        aria-label="Share on LinkedIn"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      </button>
      
      <button
        onClick={copyToClipboard}
        className="text-gray-500 hover:text-gray-700 transition-colors"
        aria-label="Copy link"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
        </svg>
      </button>
    </div>
  );
};

// Related Products Component
const RelatedProducts = ({ 
  products, 
  onProductClick 
}: { 
  products: any[];
  onProductClick: (slug: string) => void;
}) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="related-products bg-cream border-2 border-ink p-6 rounded-xl mb-8">
      <h3 className="text-xl font-display text-ink mb-4">Related Products</h3>
      <div className="space-y-4">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => onProductClick(product.slug)}
            className="flex items-center w-full text-left hover:bg-white p-2 rounded-lg transition-colors"
          >
            <div className="w-16 h-16 relative rounded-lg overflow-hidden border-2 border-ink rangeen-weave flex-shrink-0">
              {product.thumbnail ? (
                <Image
                  src={product.thumbnail}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">No Image</span>
                </div>
              )}
            </div>
            <div className="ml-3 flex-1">
              <h4 className="text-sm font-bold text-ink line-clamp-2">
                {product.name}
              </h4>
              {product.price && (
                <p className="text-sm text-secondary-400 mt-1">
                  ${product.price}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// Blog Sidebar Component
const BlogSidebar = ({ 
  blog, 
  onCategoryClick, 
  onTagClick 
}: { 
  blog: any;
  onCategoryClick: (slug: string) => void;
  onTagClick: (slug: string) => void;
}) => {
  return (
    <aside className="blog-sidebar space-y-8">
      {/* Related Products */}
      {blog?.relatedProducts && blog.relatedProducts.length > 0 && (
        <RelatedProducts
          products={blog.relatedProducts}
          onProductClick={(slug) => window.location.href = `/product/${slug}`}
        />
      )}

      {/* Categories */}
      {blog?.categories && blog.categories.length > 0 && (
        <div className="categories-widget bg-cream border-2 border-ink p-6 rounded-xl">
          <h3 className="text-xl font-display text-ink mb-4">Categories</h3>
          <ul className="space-y-2">
            {blog.categories.map((category: any) => (
              <li key={category.id}>
                <button
                  onClick={() => onCategoryClick(category.slug)}
                  className="text-ink hover:text-magenta font-semibold transition-colors flex items-center justify-between w-full text-left"
                >
                  <span>{category.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tags */}
      {blog?.tags && blog.tags.length > 0 && (
        <div className="tags-widget bg-cream border-2 border-ink p-6 rounded-xl">
          <h3 className="text-xl font-display text-ink mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag: any) => (
              <button
                key={tag.id}
                onClick={() => onTagClick(tag.slug)}
                className="text-sm px-3 py-1 border border-ink text-ink hover:bg-ink hover:text-white rounded-full transition-colors"
              >
                #{tag.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

// Main Blog Detail Component
const BlogDetail = (props: BlogDetailProps & {
  onBack: () => void;
  metaData: {
    title: string;
    description: string;
    keywords: string;
    image: string;
    url: string;
  };
}) => {
  const {
    blog,
    relatedBlogs,
    loading,
    error,
    onCategoryClick,
    onTagClick,
    onProductClick,
    onShareClick,
    onBack,
    metaData,
  } = props;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="blog-detail-loading min-h-screen bg-cream">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            {/* Header Skeleton */}
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6" />
            <div className="aspect-[16/9] bg-gray-200 rounded mb-8" />
            
            {/* Content Skeleton */}
            <div className="max-w-4xl mx-auto">
              <div className="h-10 bg-gray-200 rounded w-3/4 mb-4" />
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-8" />
              
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-detail-error min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-display text-ink mb-2">Something went wrong</h2>
          <p className="text-secondary-400 mb-4">{error}</p>
          <button
            onClick={onBack}
            className="bg-magenta text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-600 transition-colors"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-not-found min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-display text-ink mb-2">Blog post not found</h2>
          <p className="text-secondary-400 mb-4">The blog post you're looking for doesn't exist.</p>
          <button
            onClick={onBack}
            className="bg-magenta text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-600 transition-colors"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail bg-cream min-h-screen">
      {/* Hero Section */}
      <div className="blog-hero relative">
        <div className="aspect-[16/9] md:aspect-[21/9] relative bg-gray-900 overflow-hidden">
          {blog.featuredImage && (
            <Image
              src={blog.featuredImage}
              alt={blog.title}
              fill
              className="object-cover opacity-70"
              priority
              sizes="100vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12">
              {/* Categories */}
              {blog.categories && blog.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {blog.categories.map((category: any) => (
                    <button
                      key={category.id}
                      onClick={() => onCategoryClick(category.slug)}
                      className="text-sm px-3 py-1 bg-magenta text-white font-bold uppercase tracking-wide rounded-full hover:bg-primary-600 transition-colors"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-white max-w-4xl mb-4">
                {blog.title}
              </h1>
              
              <div className="flex items-center text-white/80 text-sm space-x-4">
                <time dateTime={blog.publishedAt || blog.createdAt}>
                  {formatDate(blog.publishedAt || blog.createdAt)}
                </time>
                {blog.readTime && <span>• {blog.readTime} min read</span>}
                {blog.viewCount && <span>• {blog.viewCount} views</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="blog-content">
        <div className="container mx-auto px-4 py-8">
          <BlogBreadcrumb
            onBack={onBack}
            category={blog.categories?.[0]?.name}
            title={blog.title}
          />

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Article Content */}
            <article className="lg:w-2/3">
              {/* Share Buttons */}
              <div className="flex justify-end mb-8 pb-6 border-b-2 border-ink">
                <ShareButtons
                  url={`${window.location.origin}${metaData.url}`}
                  title={blog.title}
                  description={blog.excerpt}
                  onShareClick={onShareClick}
                />
              </div>

              {/* Blog Content */}
              <div className="prose prose-lg max-w-none mb-12">
                {blog.content ? (
                  <div 
                    dangerouslySetInnerHTML={{ 
                      __html: sanitizeHtml(blog.content.replace(/container/g, '')) 
                    }} 
                  />
                ) : (
                  <p className="text-gray-600">{blog.excerpt}</p>
                )}
              </div>

              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="tags-section mb-12">
                  <h3 className="text-lg font-display text-ink mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag: any) => (
                      <button
                        key={tag.id}
                        onClick={() => onTagClick(tag.slug)}
                        className="text-sm px-3 py-1 border border-ink text-ink hover:bg-ink hover:text-white rounded-full transition-colors"
                      >
                        #{tag.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-8">
                <BlogSidebar
                  blog={blog}
                  onCategoryClick={onCategoryClick}
                  onTagClick={onTagClick}
                />
              </div>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs && relatedBlogs.length > 0 && (
            <section className="related-blogs mt-16">
              <h2 className="text-2xl font-display text-ink mb-8">Related Posts</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedBlogs.map((relatedBlog) => (
                  <article
                    key={relatedBlog.id}
                    className="bg-white rounded-xl border-2 border-ink overflow-hidden transition-colors cursor-pointer"
                    onClick={() => window.location.href = `/blog/${relatedBlog.slug}`}
                  >
                    <div className="aspect-[16/10] relative rangeen-weave">
                      {relatedBlog.featuredImage && (
                        <Image
                          src={relatedBlog.featuredImage}
                          alt={relatedBlog.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-ink mb-2 line-clamp-2">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-secondary-400 text-sm line-clamp-2">
                        {relatedBlog.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;