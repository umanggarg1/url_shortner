'use client'

import { useState } from "react";
import ShortenForm from "./shortenForm";
import UrlList from "./url-list";


export default function UrlShortenerContainer() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey((prevKey) => prevKey + 1);
  };
  
  return (
    <div>
      <ShortenForm handleRefresh={handleRefresh} />
      <UrlList key={refreshKey}  />
    </div>
  )
}
