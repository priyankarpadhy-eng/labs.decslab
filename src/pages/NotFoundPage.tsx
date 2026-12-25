import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="max-w-4xl w-full mx-auto px-6 md:px-10 py-20 md:py-28 flex-1 flex flex-col justify-center">
      <p className="font-mono text-sm text-[#8C52FF] mb-3">404</p>
      <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight text-[#12101A] leading-none mb-4">
        Page not found
      </h1>
      <p className="text-base md:text-lg text-[#4A4458] max-w-[46ch] mb-8">
        The page you are looking for does not exist at labs.decslab.in.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#8C52FF] rounded-full hover:bg-[#7A3EF2] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C52FF] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <Link
          to="/support"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#12101A] border border-[#D4CCE6] rounded-full hover:border-[#8C52FF] hover:text-[#8C52FF] transition-colors duration-150 whitespace-nowrap"
        >
          Support
        </Link>
      </div>
    </div>
  );
}
