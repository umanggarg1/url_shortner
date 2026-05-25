'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface ShortenFormProps {
  handleRefresh: () => void;
 }


export default function ShortenForm({ handleRefresh }: ShortenFormProps) {

  const [url, setUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);


  const handleSubmit = async (e : React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // console.log(url);

    try {
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to shorten URL');
      }

      const data = await response.json();

      console.log(data);

      setUrl('');
      handleRefresh();

    } catch (error) {
      console.error('Error shortening URL:', error);

    } finally {
      console.log('Request completed');
      setLoading(false);
    }



    // console.log('Form submitted');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="space-y-4">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="h-12"
          type="url"
          placeholder="Enter URL to shorten"
          required
        />

        <Button className="w-full p-2" type="submit" disabled={loading}>
          {loading ? 'Shortening...' : 'Shorten URL'}
        </Button>
      </div>
    </form>
  );
}