import Link from 'next/link';
import { Button } from './ui/button';
import { CopyIcon, EyeIcon } from 'lucide-react';

export default function UrlList() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Recent URLs</h2>

      <ul className="space-y-2">
        <li className="flex items-center justify-between gap-2 rounded-lg border p-3">
          <Link
            href="https://www.cand.site/blog"
            target="_blank"
            className="truncate text-blue-500 hover:underline"
          >
            https://www.cand.site/blog
          </Link>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:bg-muted"
            >
              <CopyIcon className="h-4 w-4" />
              <span className="sr-only">Copy URL</span>
            </Button>

            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <EyeIcon className="h-4 w-4" />
              100 views
            </span>
          </div>
        </li>
      </ul>
    </div>
  );
}