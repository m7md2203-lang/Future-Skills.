import { useState, useEffect } from 'react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';

export function useApi<T>(url: string, dependencies: any[] = []) {
  const { language } = useLanguage();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Add language parameter to URL
      const urlObj = new URL(url, window.location.origin);
      urlObj.searchParams.set('lang', language);
      
      const response = await fetch(urlObj.toString());
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url, language, ...dependencies]);

  return { data, loading, error, refetch: fetchData };
}

export function useCategories() {
  return useApi<{ categories: any[] }>('/api/categories');
}

export function useSkills() {
  return useApi<{ skills: any[] }>('/api/skills');
}

export function useUniversities(region?: string) {
  const url = region ? `/api/universities?region=${region}` : '/api/universities';
  return useApi<{ universities: any[] }>(url, [region]);
}

export function useSubscriptionPlans() {
  return useApi<{ plans: any[] }>('/api/subscription-plans');
}

export function useBadges() {
  return useApi<{ badges: any[] }>('/api/badges');
}

export function useSearch(query: string, type: 'skills' | 'universities' | 'all' = 'all') {
  const [data, setData] = useState<{ skills?: any[], universities?: any[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    if (!query || query.length < 2) {
      setData(null);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const urlObj = new URL('/api/search', window.location.origin);
        urlObj.searchParams.set('q', query);
        urlObj.searchParams.set('type', type);
        urlObj.searchParams.set('lang', language);
        
        const response = await fetch(urlObj.toString());
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, type, language]);

  return { data, loading, error };
}

export function useCategorySkills(categoryId: number | null) {
  const url = categoryId ? `/api/categories/${categoryId}/skills` : null;
  const [data, setData] = useState<{ skills: any[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const urlObj = new URL(url, window.location.origin);
        urlObj.searchParams.set('lang', language);
        
        const response = await fetch(urlObj.toString());
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, language]);

  return { data, loading, error };
}
