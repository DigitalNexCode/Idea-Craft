
'use client';

import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';

export default function ScrollButton() {
  const handleScroll = () => {
    const element = document.getElementById('ideacraft');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Button size="lg" className="mt-8" onClick={handleScroll}>
      Start Crafting <Rocket className="ml-2 h-5 w-5" />
    </Button>
  );
}

    