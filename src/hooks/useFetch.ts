import { useState } from 'react';

interface FetchOptions extends RequestInit {
  body?: string;
}

interface UseFetchReturn<T> {
  loading: boolean;
  data: T | null;
  fetchData: (url: string, options?: FetchOptions) => Promise<T>;
}

function useFetch<T = unknown>(): UseFetchReturn<T> {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<T | null>(null);

  const fetchData = async (url: string, options: FetchOptions = {}): Promise<T> => {
    setLoading(true);
    setData(null);

    const response = await fetch(url, options);
    
    const logEntry = {
      url,
      method: options.method || 'GET',
      payloadBody: options.body ? JSON.parse(options.body) : null,
      responseStatus: response.status
    };

    const existingLogs = JSON.parse(localStorage.getItem('apiCallLogs') || '[]');
    existingLogs.push(logEntry);
    localStorage.setItem('apiCallLogs', JSON.stringify(existingLogs));

    if (!response.ok) {
      setLoading(false);
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result: T = await response.json();
    setData(result);
    setLoading(false);
    return result;
  };

  return { loading, data, fetchData };
}

export default useFetch;