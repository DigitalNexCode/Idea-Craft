import { Lightbulb } from 'lucide-react';
import type { SVGProps } from 'react';

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="p-3 bg-primary/10 rounded-full border-4 border-primary/20">
        <Lightbulb className="h-8 w-8 md:h-10 md:w-10 text-primary" {...props} />
    </div>
  );
}
