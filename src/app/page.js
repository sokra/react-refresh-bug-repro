import { Suspense } from 'react';
import { Random } from './random';
import { Client } from './client';

export default async function Page() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return (
    <>
      <Random />
      <Suspense>
        <Random />
        <Client />
      </Suspense>
    </>
  );
}
