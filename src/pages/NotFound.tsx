import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-parchment-base flex flex-col items-center justify-center p-6 text-center space-y-6 text-cocoa-deep">
      <span className="font-body text-[10px] font-black uppercase tracking-[0.5em] text-burnt-caramel">
        Error 404
      </span>
      <h1 className="text-5xl md:text-7xl font-display italic font-black">Page Not Found</h1>
      <p className="font-serif italic text-lg text-cocoa-deep/60 max-w-md">
        The requested collection or route does not exist in our registry.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-cocoa-deep text-white rounded-xl font-body text-xs font-black uppercase tracking-widest hover:bg-burnt-caramel transition-colors"
        >
          Return Home
        </button>
        <button
          onClick={() => navigate('/shop')}
          className="px-8 py-3 border border-cocoa-deep/20 text-cocoa-deep rounded-xl font-body text-xs font-black uppercase tracking-widest hover:border-burnt-caramel hover:text-burnt-caramel transition-colors"
        >
          Browse Shop
        </button>
      </div>
    </div>
  );
}
