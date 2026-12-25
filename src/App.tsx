import React, { useEffect } from 'react';
import { ArchStudioViewer } from './arch36x42/ArchStudioViewer';

export const App: React.FC = () => {
  useEffect(() => {
    document.body.classList.add('viewer-active');
    return () => document.body.classList.remove('viewer-active');
  }, []);

  return <ArchStudioViewer />;
};
