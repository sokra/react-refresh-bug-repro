'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { startTransition, useOptimistic } from 'react';
import { Random } from './random';

function useQuery() {
  const router = useRouter();
  const uSP = useSearchParams();
  const [searchParams, setOptimisticSearchParams] = useOptimistic(
    new URLSearchParams(uSP)
  );

  const query = searchParams.get('query') ?? '';
  const setQuery = (query) => {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set('query', query);
    startTransition(() => {
      setOptimisticSearchParams(searchParams);
      router.replace(`/?${searchParams.toString()}`);
    });
  };
  return [query, setQuery];
}

export function Client() {
  const [query, setQuery] = useQuery();
  return (
    <>
      <Random />
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        placeholder="Change me fef"
      />
    </>
  );
}
