'use client';

import { useState } from 'react';

export function Random() {
  const s = useState(() => Math.random())[0];
  return (
    <div>
      {s} - {Math.random()}
    </div>
  );
}
