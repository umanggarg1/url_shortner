'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Check, CopyIcon, EyeIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type UrlItem = {
  id: string;
  shortUrl: string;
  originalUrl: string;
  visits: number;
};

export default function UrlList() {
  const [urls, setUrls] = useState<UrlItem[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyUrl, setCopyUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const shortenerApiUrl = (code: string) => `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/${code}`;

  // console.log(urls);

  const fetchUrls = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/urls');

      if (!response.ok) {
        throw new Error('Failed to fetch URLs');
      }

      const data = await response.json();

      setUrls(data);
    } catch (error) {
      console.error('Error fetching URLs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyUrl = (code: string) => {
    const urlToCopy = shortenerApiUrl(code);
    navigator.clipboard.writeText(urlToCopy).then(() => {
      setCopied(true);
      setCopyUrl(code);
      setTimeout(() => {
        setCopied(false);
        setCopyUrl(null)
      }, 2000);
    })
  }

  useEffect(() => {
    const loadUrls = async () => {
      await fetchUrls();
    };
    loadUrls();
  }, []);


    if (loading) {
      return <div className="text-muted-foreground">Loading...</div>;
    }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Recent URLs</h2>

      <ul className="space-y-2">
        {urls.map((url) => (
          
          <li key={url.id} className="flex items-center justify-between gap-2 rounded-lg border p-3">
          <Link
            href={`/${url.shortUrl}`}
            target="_blank"
            className="truncate text-blue-500 hover:underline"
          >
            {shortenerApiUrl(url.shortUrl)}
          </Link>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:bg-muted"
              onClick={() => handleCopyUrl(url.shortUrl)}
            >
              {
                copied && copyUrl === url.shortUrl ? <Check className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />
              }
              <span className="sr-only">Copy URL</span>
            </Button>
  
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <EyeIcon className="h-4 w-4" />
              {url.visits} views
            </span>
          </div>
        </li>

        ))}
          
        
      </ul>
    </div>
  );
}