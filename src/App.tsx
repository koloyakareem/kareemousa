import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { BlogPostPage } from '@/components/blog-post';
import { CertificatesPage } from '@/components/certificates-page';
import { PortfolioSite } from '@/components/portfolio-site';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return hash;
}

function App() {
  const hash = useHashRoute();
  const postMatch = hash.match(/^#\/blog\/([a-z0-9-]+)/i);
  const slug = postMatch?.[1];
  const isCertificates = /^#\/certificates\/?$/i.test(hash);

  useEffect(() => {
    if (hash.startsWith('#/')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary>
          {isCertificates ? (
            <CertificatesPage />
          ) : slug ? (
            <BlogPostPage slug={slug} />
          ) : (
            <PortfolioSite />
          )}
        </ErrorBoundary>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
