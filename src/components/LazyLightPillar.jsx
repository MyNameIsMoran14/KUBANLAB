import React, { lazy, Suspense } from 'react';

const LightPillar = lazy(() => import('./LightPillar'));

const LazyLightPillar = (props) => {
  return (
    <Suspense fallback={<div className="light-pillar-fallback" />}>
      <LightPillar {...props} />
    </Suspense>
  );
};

export default LazyLightPillar;