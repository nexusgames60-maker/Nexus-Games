import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Search, Menu, X, Gamepad2, TrendingUp, Star, Zap, ShieldCheck, Truck, Send, MessageSquare, Sparkles, ChevronRight, RefreshCw, Mail, Phone, MapPin, HelpCircle, Info, Clock, Lock, LayoutGrid, Palette, Users, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';

// --- Components ---

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse bg-zinc-800/50 rounded-lg ${className}`} />
);

const GameCardSkeleton = () => (
  <div className="bg-zinc-900/40 border border-white/5 rounded-3xl overflow-hidden">
    <Skeleton className="aspect-[3/4] w-full rounded-none" />
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-start">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-12" />
      </div>
      <Skeleton className="h-4 w-1/2" />
      <div className="flex justify-between items-center pt-4">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>
    </div>
  </div>
);

const GameDetailsSkeleton = () => (
  <div className="pb-24">
    <div className="relative h-[50vh] bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 absolute inset-0 flex items-end pb-12">
        <div className="flex flex-col md:flex-row gap-12 items-end w-full">
          <Skeleton className="w-64 h-80 rounded-3xl" />
          <div className="flex-1 space-y-6">
            <div className="flex gap-3">
              <Skeleton className="h-6 w-24 rounded" />
              <Skeleton className="h-6 w-24 rounded" />
            </div>
            <Skeleton className="h-16 w-3/4" />
            <div className="flex items-center gap-6">
              <div className="space-y-2">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
              <Skeleton className="h-14 w-48 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
      <div className="lg:col-span-2 space-y-12">
        <section className="space-y-6">
          <Skeleton className="h-8 w-48" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </section>
        <Skeleton className="h-64 w-full rounded-3xl" />
      </div>
      <div className="space-y-8">
        <Skeleton className="h-96 w-full rounded-3xl" />
      </div>
    </div>
  </div>
);

const Breadcrumbs = ({ items }: { items: { label: string; path?: string }[] }) => {
  return (
    <nav className="flex items-center gap-2 text-sm font-medium mb-8">
      <Link to="/" className="text-gray-500 hover:text-white transition-colors">Home</Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 text-gray-700" />
          {item.path ? (
            <Link to={item.path} className="text-gray-500 hover:text-white transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-indigo-400">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

const ChatBox = ({ orderId }: { orderId: number }) => {
  const [messages, setMessages] = React.useState<any[]>([]);
  const [newMessage, setNewMessage] = React.useState('');
  const { user } = useApp();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const fetchMessages = React.useCallback(() => {
    fetch(`/api/orders/${orderId}/messages`)
      .then(res => res.json())
      .then(setMessages);
  }, [orderId]);

  React.useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [fetchMessages]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const res = await fetch(`/api/orders/${orderId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: newMessage })
    });

    if (res.ok) {
      setNewMessage('');
      fetchMessages();
    }
  };

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-3xl flex flex-col h-[600px] lg:h-[700px] overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600/20 p-2 rounded-lg">
            <MessageSquare className="w-5 h-5 text-indigo-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Order Support Chat</h3>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Active Support Session</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Live</span>
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10 bg-black/20">
        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.sender_id === user?.id ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-sm shadow-lg ${
              m.sender_id === user?.id 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-zinc-800 text-gray-200 rounded-tl-none border border-white/5'
            }`}>
              <div className="flex items-center justify-between gap-4 mb-2">
                <p className="font-black text-[9px] uppercase tracking-widest opacity-70">
                  {m.role === 'admin' ? '🛡️ NEXUS SUPPORT' : m.username}
                </p>
                <span className="text-[9px] opacity-50">
                  {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="whitespace-pre-wrap leading-relaxed">{m.message}</p>
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-12">
            <div className="bg-white/5 p-6 rounded-full mb-4">
              <Sparkles className="w-8 h-8 text-indigo-500/50" />
            </div>
            <p className="text-gray-500 text-sm italic">
              No messages yet. Our support team is ready to help you with your order!
            </p>
          </div>
        )}
      </div>

      <div className="p-4 bg-zinc-900/80 border-t border-white/10">
        {user?.role === 'admin' && (
          <div className="flex flex-wrap gap-2 mb-4">
            <button 
              type="button"
              onClick={() => setNewMessage("Steam Username: \nPassword: ")}
              className="text-[9px] font-black bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 px-3 py-2 rounded-lg transition-all border border-indigo-500/20 uppercase tracking-widest"
            >
              + SEND STEAM CREDENTIALS
            </button>
            <button 
              type="button"
              onClick={() => setNewMessage("Your order is ready! I have sent the Steam credentials above. Please let me know if you need any help.")}
              className="text-[9px] font-black bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 px-3 py-2 rounded-lg transition-all border border-emerald-500/20 uppercase tracking-widest"
            >
              + MARK AS READY
            </button>
          </div>
        )}
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input 
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 bg-black/50 border border-white/10 rounded-xl px-5 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all"
          />
          <button 
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all shadow-lg shadow-indigo-500/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4 mt-4">
      {[
        { label: 'HRS', value: timeLeft.hours },
        { label: 'MIN', value: timeLeft.minutes },
        { label: 'SEC', value: timeLeft.seconds }
      ].map((t, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl w-14 h-14 flex items-center justify-center mb-1">
            <span className="text-white font-black text-xl">{t.value.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-[10px] font-black text-gray-500 tracking-widest">{t.label}</span>
        </div>
      ))}
    </div>
  );
};

const Navbar = () => {
  const { user, setUser, cart } = useApp();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/store?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-black/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <Gamepad2 className="w-8 h-8 text-indigo-500" />
              <span className="text-xl font-bold tracking-tighter text-white">NEXUS<span className="text-indigo-500">GAMES</span></span>
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
              <Link to="/store" className="hover:text-white transition-colors">Store</Link>
              <Link to="/categories" className="hover:text-white transition-colors">Categories</Link>
              <Link to="/about" className="hover:text-white transition-colors">About</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 focus-within:border-indigo-500/50 transition-all">
              <button type="submit" className="p-0 border-none bg-transparent cursor-pointer flex items-center justify-center">
                <Search className="w-4 h-4 text-gray-500 hover:text-indigo-500 transition-colors" />
              </button>
              <input 
                type="text" 
                placeholder="Search games..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-gray-600 ml-2 w-40" 
              />
            </form>

            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-4 mr-2">
                  <Link to="/orders" className="text-sm text-gray-400 hover:text-white transition-colors">My Orders</Link>
                </div>
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">{user.username}</span>
                </Link>
                <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20">
                Login
              </Link>
            )}

            <button className="md:hidden p-2 text-gray-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <form onSubmit={handleSearch} className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <button type="submit" className="p-0 border-none bg-transparent cursor-pointer flex items-center justify-center">
                  <Search className="w-4 h-4 text-gray-500" />
                </button>
                <input 
                  type="text" 
                  placeholder="Search games..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-gray-600 ml-2 w-full" 
                />
              </form>
              <Link to="/store" className="block text-gray-400 hover:text-white font-medium py-2" onClick={() => setIsMenuOpen(false)}>Store</Link>
              <Link to="/categories" className="block text-gray-400 hover:text-white font-medium py-2" onClick={() => setIsMenuOpen(false)}>Categories</Link>
              <Link to="/about" className="block text-gray-400 hover:text-white font-medium py-2" onClick={() => setIsMenuOpen(false)}>About</Link>
              {!user && <Link to="/login" className="block bg-indigo-600 text-white text-center font-bold py-3 rounded-xl" onClick={() => setIsMenuOpen(false)}>Login</Link>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black border-t border-white/10 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-white font-bold mb-4">Store</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/store" className="hover:text-indigo-400">All Games</Link></li>
            <li><Link to="/deals" className="hover:text-indigo-400">Daily Deals</Link></li>
            <li><Link to="/new" className="hover:text-indigo-400">New Releases</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/contact" className="hover:text-indigo-400">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-indigo-400">FAQ</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-400">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Account</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/dashboard" className="hover:text-indigo-400">My Profile</Link></li>
            <li><Link to="/orders" className="hover:text-indigo-400">Order History</Link></li>
            <li><Link to="/wishlist" className="hover:text-indigo-400">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-500 mb-4">Get the latest deals and updates.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full focus:outline-none focus:border-indigo-500" />
            <button className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold text-white">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Gamepad2 className="w-6 h-6 text-indigo-500" />
          <span className="text-lg font-bold text-white">NEXUS<span className="text-indigo-500">GAMES</span></span>
        </div>
        <p className="text-xs text-gray-600">© 2024 Nexus Games Store. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const GameCard = ({ game }: any) => {
  const { addToCart } = useApp();
  const discount = Math.round(((game.price - game.discount_price) / game.price) * 100);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden group hover:border-indigo-500/30 transition-all"
    >
      <Link to={`/game/${game.id}`} className="block relative aspect-[3/4] overflow-hidden">
        <img src={game.image_url} alt={game.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
        <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">
          -{discount}%
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/game/${game.id}`} className="text-white font-bold text-lg mb-1 block hover:text-indigo-400 transition-colors line-clamp-1">{game.title}</Link>
        <p className="text-gray-500 text-xs mb-4">{game.category}</p>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-white font-black text-xl">PKR {game.discount_price}</span>
            <span className="text-gray-500 line-through text-xs">PKR {game.price}</span>
          </div>
          <button
            onClick={() => addToCart(game)}
            className="bg-white/10 hover:bg-indigo-600 text-white p-2.5 rounded-xl transition-all"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const Home = () => {
  const [featured, setFeatured] = React.useState([]);
  const [trending, setTrending] = React.useState([]);
  const [newlyAdded, setNewlyAdded] = React.useState([]);
  const [bannerUrl, setBannerUrl] = React.useState('https://picsum.photos/seed/gaming/1920/1080');
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchHomeData = async () => {
      setIsLoading(true);
      try {
        const [fRes, tRes, nRes, sRes] = await Promise.all([
          fetch('/api/games?featured=1'),
          fetch('/api/games?trending=1'),
          fetch('/api/games?new=1'),
          fetch('/api/settings/home_banner_url')
        ]);
        
        const [fData, tData, nData, sData] = await Promise.all([
          fRes.json(),
          tRes.json(),
          nRes.json(),
          sRes.json()
        ]);

        setFeatured((fData.games || []).slice(0, 4));
        setTrending((tData.games || []).slice(0, 4));
        setNewlyAdded((nData.games || []).slice(0, 4));
        if (sData.value) setBannerUrl(sData.value);
      } catch (err) {
        console.error("Failed to fetch home data", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const flashSaleEnd = React.useMemo(() => {
    const d = new Date();
    d.setHours(23, 59, 59);
    return d;
  }, []);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {isLoading ? (
            <Skeleton className="w-full h-full rounded-none opacity-20" />
          ) : (
            <>
              <img src={bannerUrl} className="w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </>
          )}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            {isLoading ? (
              <div className="space-y-8">
                <Skeleton className="h-6 w-48 rounded-full" />
                <div className="space-y-4">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-3/4" />
                </div>
                <Skeleton className="h-6 w-full" />
                <div className="flex gap-4">
                  <Skeleton className="h-14 w-40 rounded-2xl" />
                  <Skeleton className="h-14 w-40 rounded-2xl" />
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                  <span className="inline-block bg-indigo-600/20 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-500/30 w-fit">Flash Sale Live</span>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Ends In:</span>
                    <CountdownTimer targetDate={flashSaleEnd} />
                  </div>
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none tracking-tighter">
                  BUY CHEAP <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">STEAM GAMES</span>
                </h1>
                <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                  Instant delivery, secure payments, and the best prices for your favorite titles. Join thousands of gamers today.
                </p>
                <div className="flex gap-4">
                  <Link to="/store" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-indigo-500/20">
                    Browse Store
                  </Link>
                  <Link to="/deals" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all backdrop-blur-md">
                    View Deals
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Instant Delivery", desc: "Get your Steam keys immediately after purchase." },
            { icon: ShieldCheck, title: "Secure Payments", desc: "100% secure checkout with multiple payment options." },
            { icon: Truck, title: "Best Prices", desc: "We offer the most competitive prices on the market." }
          ].map((f, i) => (
            <div key={i} className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl flex items-start gap-6">
              <div className="bg-indigo-600/20 p-4 rounded-2xl">
                <f.icon className="w-8 h-8 text-indigo-500" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Games */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">FEATURED GAMES</h2>
            <p className="text-gray-500">Hand-picked titles just for you</p>
          </div>
          <Link to="/store" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <GameCardSkeleton key={i} />)
          ) : (
            featured.map((g: any) => <GameCard key={g.id} game={g} />)
          )}
        </div>
      </section>

      {/* Trending */}
      <section className="bg-zinc-900/30 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <TrendingUp className="w-8 h-8 text-indigo-500" />
            <h2 className="text-3xl font-black text-white tracking-tight">TRENDING NOW</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => <GameCardSkeleton key={i} />)
            ) : (
              trending.map((g: any) => <GameCard key={g.id} game={g} />)
            )}
          </div>
        </div>
      </section>

      {/* Newly Added */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <Sparkles className="w-8 h-8 text-yellow-500" />
            <div>
              <h2 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Newly Added Games</h2>
              <p className="text-gray-500">The latest titles added to our store</p>
            </div>
          </div>
          <Link to="/store" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <GameCardSkeleton key={i} />)
          ) : (
            newlyAdded.map((g: any) => <GameCard key={g.id} game={g} />)
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black text-white mb-12 text-center tracking-tight">BROWSE BY CATEGORY</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Action', 'RPG', 'Horror', 'Open World', 'Strategy', 'Indie'].map((cat) => (
            <Link
              key={cat}
              to={`/store?category=${cat}`}
              className="bg-zinc-900/50 border border-white/5 hover:border-indigo-500/50 p-6 rounded-2xl text-center transition-all group"
            >
              <span className="text-gray-400 font-bold group-hover:text-white transition-colors">{cat}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

const Store = () => {
  const [games, setGames] = React.useState([]);
  const [pagination, setPagination] = React.useState<any>(null);
  const [search, setSearch] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [page, setPage] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  React.useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('search');
    const p = searchParams.get('page');
    setCategory(cat || '');
    setSearch(q || '');
    setPage(p ? parseInt(p) : 1);
  }, [searchParams]);

  React.useEffect(() => {
    const fetchGames = async () => {
      setIsLoading(true);
      const url = new URL('/api/games', window.location.origin);
      if (category) url.searchParams.append('category', category);
      if (search) url.searchParams.append('search', search);
      url.searchParams.append('page', page.toString());
      url.searchParams.append('limit', '12');

      try {
        const res = await fetch(url.toString());
        const data = await res.json();
        setGames(data.games || []);
        setPagination(data.pagination);
      } catch (err) {
        console.error("Failed to fetch games", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGames();
  }, [category, search, page]);

  const handleCategoryChange = (newCat: string) => {
    setCategory(newCat);
    setPage(1);
    const newParams = new URLSearchParams(searchParams);
    if (newCat) {
      newParams.set('category', newCat);
    } else {
      newParams.delete('category');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1);
    const newParams = new URLSearchParams(searchParams);
    if (newSearch) {
      newParams.set('search', newSearch);
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1');
    setSearchParams(newParams, { replace: true });
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Store' }]} />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight">NEXUS STORE</h1>
          <p className="text-gray-500">Explore our collection of premium Steam games</p>
        </div>
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search games..."
              value={search}
              onChange={e => handleSearchChange(e.target.value)}
              className="w-full bg-zinc-900 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <select
            value={category}
            onChange={e => handleCategoryChange(e.target.value)}
            className="bg-zinc-900 border border-white/10 rounded-2xl px-6 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">All Genres</option>
            {['Action', 'RPG', 'Horror', 'Open World', 'Strategy', 'Indie'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => <GameCardSkeleton key={i} />)
        ) : (
          <>
            {games.map((g: any) => <GameCard key={g.id} game={g} />)}
            {games.length === 0 && (
              <div className="col-span-full py-32 text-center">
                <Search className="w-16 h-16 text-gray-800 mx-auto mb-6" />
                <p className="text-gray-500 text-xl">No games found matching your criteria.</p>
              </div>
            )}
          </>
        )}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 py-8">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="p-2 rounded-lg bg-zinc-900 border border-white/5 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-colors"
          >
            <Menu className="w-5 h-5 rotate-90" />
          </button>
          
          <div className="flex gap-2">
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  page === p 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-zinc-900 border border-white/5 text-gray-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === pagination.totalPages}
            className="p-2 rounded-lg bg-zinc-900 border border-white/5 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-colors"
          >
            <Menu className="w-5 h-5 -rotate-90" />
          </button>
        </div>
      )}
    </div>
  );
};

const Register = () => {
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        navigate(`/verify?email=${encodeURIComponent(email)}`);
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (err) {
      alert('An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900/50 border border-white/10 p-10 rounded-3xl w-full max-w-md backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <Gamepad2 className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
          <h2 className="text-3xl font-black text-white tracking-tight">JOIN NEXUS</h2>
          <p className="text-gray-500 mt-2">Create an account to start gaming</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="Gamer123"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="name@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'CREATE ACCOUNT'}
          </button>
        </form>
        <p className="text-center text-gray-500 mt-8 text-sm">
          Already have an account? <Link to="/login" className="text-indigo-400 font-bold hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

const Login = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        navigate(data.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        if (data.unverified) {
          navigate(`/verify?email=${encodeURIComponent(data.email)}`);
        } else {
          alert(data.message || 'Invalid credentials');
        }
      }
    } catch (err) {
      alert('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900/50 border border-white/10 p-10 rounded-3xl w-full max-w-md backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <Gamepad2 className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
          <h2 className="text-3xl font-black text-white tracking-tight">WELCOME BACK</h2>
          <p className="text-gray-500 mt-2">Login to access your games and keys</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="name@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'SIGN IN'}
          </button>
        </form>
        <p className="text-center text-gray-500 mt-8 text-sm">
          Don't have an account? <Link to="/register" className="text-indigo-400 font-bold hover:underline">Register</Link>
        </p>
      </motion.div>
    </div>
  );
};

const Cart = () => {
  const { cart, removeFromCart, clearCart, user } = useApp();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const total = cart.reduce((acc, item) => acc + item.discount_price, 0);

  const handleCheckout = async () => {
    if (!user) return navigate('/login');
    
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, totalAmount: total, paymentMethod: 'Credit Card' })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        clearCart();
        navigate('/dashboard');
        // Using a custom notification would be better, but for now we'll rely on the dashboard view
      } else {
        setError(data.message || 'Checkout failed. Please try again.');
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError('A network error occurred. Please check your connection.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Cart' }]} />
      <h1 className="text-4xl font-black text-white mb-12 tracking-tight">YOUR SHOPPING CART</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.length === 0 ? (
            <div className="bg-zinc-900/30 border border-dashed border-white/10 rounded-3xl p-20 text-center">
              <ShoppingCart className="w-16 h-16 text-gray-700 mx-auto mb-6" />
              <p className="text-gray-500 text-xl font-medium">Your cart is empty</p>
              <Link to="/store" className="inline-block mt-6 text-indigo-400 font-bold hover:underline">Browse games</Link>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl flex items-center gap-6">
                <img src={item.image_url} className="w-24 h-32 object-cover rounded-xl" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-black text-2xl">PKR {item.discount_price}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-sm font-bold hover:underline mt-2">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl h-fit sticky top-24">
          <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-sm mb-6">
              {error}
            </div>
          )}

          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>PKR {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Tax</span>
              <span>PKR 0.00</span>
            </div>
            <div className="border-t border-white/10 pt-4 flex justify-between text-white font-black text-2xl">
              <span>Total</span>
              <span>PKR {total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || isProcessing}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                PROCESSING...
              </>
            ) : (
              'CHECKOUT NOW'
            )}
          </button>
          <p className="text-center text-gray-600 text-xs mt-6 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Secure checkout powered by Nexus
          </p>
        </div>
      </div>
    </div>
  );
};

const GameDetails = () => {
  const { id } = useParams();
  const [game, setGame] = React.useState<any>(null);
  const [reviews, setReviews] = React.useState<any[]>([]);
  const [newReview, setNewReview] = React.useState({ rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { addToCart, user } = useApp();

  const fetchReviews = React.useCallback(() => {
    fetch(`/api/games/${id}/reviews`)
      .then(res => res.json())
      .then(setReviews);
  }, [id]);

  React.useEffect(() => {
    fetch(`/api/games/${id}`).then(res => res.json()).then(data => {
      setGame(data);
      if (data) {
        document.title = `${data.title} | Nexus Games Pakistan`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', `Buy ${data.title} at the best price in Pakistan. ${data.description.substring(0, 150)}...`);
        }
      }
    });
    fetchReviews();
    
    // Reset title on unmount
    return () => {
      document.title = 'Nexus Games | Best Digital Game Store in Pakistan';
    };
  }, [id, fetchReviews]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert('Please login to leave a review');
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/games/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      if (res.ok) {
        setNewReview({ rating: 5, comment: '' });
        fetchReviews();
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to submit review');
      }
    } catch (err) {
      alert('Error submitting review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!game) return <GameDetailsSkeleton />;

  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: 'Store', path: '/store' }, { label: game.title }]} />
      </div>
      <div className="relative h-[50vh] overflow-hidden">
        <img src={game.image_url} className="w-full h-full object-cover opacity-30 blur-xl scale-110" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 absolute inset-0 flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-12 items-end">
            <motion.img
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              src={game.image_url}
              className="w-64 h-80 object-cover rounded-3xl shadow-2xl border border-white/10 relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-indigo-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Steam Global</span>
                <span className="bg-white/10 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">{game.category}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">{game.title}</h1>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-white font-black text-4xl">PKR {game.discount_price}</span>
                  <span className="text-gray-500 line-through text-sm">PKR {game.price}</span>
                </div>
                <button
                  onClick={() => addToCart(game)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-black text-white mb-6 tracking-tight uppercase">About the game</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              {game.description || "Experience the next generation of gaming with this critically acclaimed title. Immerse yourself in a rich world filled with adventure, challenges, and unforgettable moments. This Steam Global key provides instant access to the full game on your PC."}
            </p>
          </section>

          <section className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl">
            <h2 className="text-xl font-black text-white mb-6 tracking-tight uppercase">System Requirements</h2>
            <div className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
              {game.system_requirements || (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-gray-500 font-bold mb-4 uppercase tracking-widest text-[10px]">Minimum</h3>
                    <ul className="space-y-2">
                      <li><span className="text-gray-600">OS:</span> Windows 10 64-bit</li>
                      <li><span className="text-gray-600">Processor:</span> Intel Core i5-3570K</li>
                      <li><span className="text-gray-600">Memory:</span> 8 GB RAM</li>
                      <li><span className="text-gray-600">Graphics:</span> NVIDIA GeForce GTX 780</li>
                      <li><span className="text-gray-600">Storage:</span> 50 GB available space</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-gray-500 font-bold mb-4 uppercase tracking-widest text-[10px]">Recommended</h3>
                    <ul className="space-y-2">
                      <li><span className="text-gray-600">OS:</span> Windows 11 64-bit</li>
                      <li><span className="text-gray-600">Processor:</span> Intel Core i7-4790</li>
                      <li><span className="text-gray-600">Memory:</span> 16 GB RAM</li>
                      <li><span className="text-gray-600">Graphics:</span> NVIDIA GeForce GTX 1060</li>
                      <li><span className="text-gray-600">Storage:</span> 50 GB available space</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-white tracking-tight uppercase">Reviews ({reviews.length})</h2>
            </div>

            {user ? (
              <form onSubmit={handleSubmitReview} className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">Your Rating</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className={`p-1 transition-colors ${newReview.rating >= star ? 'text-yellow-500' : 'text-gray-600'}`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-400 text-xs font-bold uppercase tracking-widest">Your Comment</label>
                  <textarea
                    required
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="What did you think of the game?"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 min-h-[120px] transition-all"
                  />
                </div>
                <button
                  disabled={isSubmitting}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-black text-sm transition-all uppercase tracking-widest"
                >
                  {isSubmitting ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            ) : (
              <div className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl text-center">
                <p className="text-gray-400 mb-4">Please login to leave a review</p>
                <Link to="/login" className="text-indigo-500 font-bold hover:underline">Login Now</Link>
              </div>
            )}

            <div className="space-y-6">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={review.id}
                    className="bg-zinc-900/20 border border-white/5 p-6 rounded-3xl"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black">
                          {review.username[0].toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-white font-bold">{review.username}</h4>
                          <p className="text-gray-500 text-xs">{new Date(review.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${review.rating >= star ? 'text-yellow-500 fill-current' : 'text-gray-700'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{review.comment}</p>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-3xl">
                  <MessageSquare className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl">
            <h2 className="text-lg font-bold text-white mb-6">Game Info</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-4">
                <span className="text-gray-500">Publisher</span>
                <span className="text-white font-medium">{game.publisher || "Nexus Interactive"}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-4">
                <span className="text-gray-500">Release Date</span>
                <span className="text-white font-medium">{game.release_date || "2023-10-15"}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-4">
                <span className="text-gray-500">Genre</span>
                <span className="text-white font-medium">{game.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Platform</span>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Gamepad2 className="w-4 h-4" /> Steam
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 p-8 rounded-3xl">
            <h2 className="text-lg font-bold text-indigo-400 mb-4">Why buy from Nexus?</h2>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3"><Zap className="w-5 h-5 text-indigo-500 shrink-0" /> Fast account delivery</li>
              <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-indigo-500 shrink-0" /> Official Steam keys</li>
              <li className="flex gap-3"><Truck className="w-5 h-5 text-indigo-500 shrink-0" /> 24/7 Customer support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderHistory = () => {
  const [orders, setOrders] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { user } = useApp();

  React.useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders/my');
        const data = await res.json();
        setOrders(data || []);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Order History' }]} />
      
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight">ORDER HISTORY</h1>
          <p className="text-gray-500">Manage and view all your past purchases</p>
        </div>
      </div>

      <div className="space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 space-y-4">
              <div className="flex justify-between">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-10 w-40 rounded-xl" />
            </div>
          ))
        ) : orders.length > 0 ? (
          orders.map((order: any) => (
            <div key={order.id} className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="bg-white/5 px-8 py-4 flex justify-between items-center border-b border-white/5">
                <div className="flex gap-8">
                  <div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Order Date</p>
                    <p className="text-white font-bold text-sm">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total Amount</p>
                    <p className="text-white font-bold text-sm">PKR {order.total_amount}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Order ID</p>
                    <p className="text-white font-bold text-sm">#{order.id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                  order.status === 'completed' 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                    : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="p-8 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Games Purchased:</p>
                  <p className="text-white font-medium">{order.games}</p>
                </div>
                <Link 
                  to={`/order/${order.id}`} 
                  className="bg-white/5 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 group-hover:bg-indigo-600"
                >
                  View Details <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-zinc-900/30 border border-dashed border-white/10 rounded-3xl p-20 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-700 mx-auto mb-6" />
            <p className="text-gray-500 text-xl font-medium">You haven't placed any orders yet</p>
            <Link to="/store" className="inline-block mt-6 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [orders, setOrders] = React.useState([]);
  const { user } = useApp();

  React.useEffect(() => {
    fetch('/api/orders/my').then(res => res.json()).then(setOrders);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 space-y-2">
          <h2 className="text-gray-500 text-xs font-black uppercase tracking-widest mb-4 px-4">Dashboard</h2>
          <button className="w-full text-left px-4 py-3 rounded-xl bg-indigo-600 text-white font-bold">My Orders</button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">Wishlist</button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">Settings</button>
        </aside>
        <main className="flex-1">
          <h1 className="text-3xl font-black text-white mb-8 tracking-tight">MY ORDERS</h1>
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div key={order.id} className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden">
                <div className="bg-white/5 px-8 py-4 flex justify-between items-center border-b border-white/5">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Order Date</p>
                      <p className="text-white font-bold text-sm">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total</p>
                    <p className="text-white font-bold text-sm">PKR {order.total_amount}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/30">
                    {order.status}
                  </span>
                </div>
                <div className="p-8">
                  <p className="text-gray-400 text-sm mb-4">Games: <span className="text-white font-medium">{order.games}</span></p>
                  <Link to={`/order/${order.id}`} className="text-indigo-400 font-bold text-sm hover:underline">View Keys & Details →</Link>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <p className="text-gray-500 text-center py-12">No orders found.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const OrderDetails = () => {
  const [order, setOrder] = React.useState<any>(null);
  const { id } = useParams();

  React.useEffect(() => {
    fetch(`/api/orders/${id}`).then(res => res.json()).then(setOrder);
  }, [id]);

  if (!order) return <div className="p-20 text-center text-white">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Dashboard', path: '/dashboard' }, { label: `Order #${order.id}` }]} />
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">ORDER <span className="text-indigo-500">#{order.id}</span></h1>
          <p className="text-gray-500 mt-2 font-medium">Placed on {new Date(order.created_at).toLocaleDateString()} • {order.items.length} Items</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <span className="text-emerald-500 font-black text-sm uppercase tracking-widest">{order.status}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-8">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-3">
            <Gamepad2 className="w-6 h-6 text-indigo-500" />
            Purchased Games
          </h2>
          {order.items.map((item: any) => (
            <motion.div 
              key={item.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/50 border border-white/10 p-6 sm:p-8 rounded-3xl group hover:border-indigo-500/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-8">
                <img src={item.image_url} className="w-24 h-32 object-cover rounded-xl shadow-2xl group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-indigo-600/20 text-indigo-400 text-[9px] font-black px-2 py-1 rounded uppercase tracking-widest">Steam Account</span>
                    <span className="bg-white/5 text-gray-500 text-[9px] font-black px-2 py-1 rounded uppercase tracking-widest">Offline Mode</span>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">Full game access with lifetime support.</p>
                </div>
              </div>
              
              <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-indigo-600/20 p-2 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-indigo-500" />
                  </div>
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">Support Notice</p>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Your activation credentials (Username & Password) will be provided directly by our support team in the <span className="text-indigo-400 font-bold">Order Support Chat</span>. Please wait for an admin to respond.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-indigo-500" />
            Order Support
          </h2>
          <ChatBox orderId={order.id} />
          
          <div className="p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
              <HelpCircle className="w-24 h-24 text-indigo-500" />
            </div>
            <h4 className="text-lg font-black text-white mb-3 uppercase tracking-tight">Need Assistance?</h4>
            <p className="text-sm text-gray-400 leading-relaxed relative z-10">
              Our support team is available 24/7 to help you with login issues or game setup. 
              Use the chat above to get instant help from our experts.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs font-bold text-indigo-400 uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                24/7 Support
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                Instant Reply
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminOrders = () => {
  const [allOrders, setAllOrders] = React.useState([]);
  const [activeChatOrderId, setActiveChatOrderId] = React.useState<number | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const fetchOrders = () => {
    setIsLoading(true);
    fetch('/api/admin/orders')
      .then(res => res.json())
      .then(data => {
        setAllOrders(data);
        setIsLoading(false);
      });
  };

  React.useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Admin', path: '/admin' }, { label: 'All Orders' }]} />
      
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight uppercase">Order Management</h1>
          <p className="text-gray-500">Monitor and manage all customer transactions and support chats.</p>
        </div>
        <button 
          onClick={fetchOrders}
          className="bg-white/5 hover:bg-white/10 text-white p-3 rounded-xl transition-all"
          title="Refresh Orders"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-500 uppercase tracking-widest border-b border-white/5">
                <th className="pb-4">Order ID</th>
                <th className="pb-4">Customer</th>
                <th className="pb-4">Games</th>
                <th className="pb-4">Date</th>
                <th className="pb-4 text-right">Amount</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {allOrders.map((o: any) => (
                <tr key={o.id} className="text-sm hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 text-white font-bold">
                    <Link to={`/order/${o.id}`} className="hover:text-indigo-400">#{o.id}</Link>
                  </td>
                  <td className="py-4">
                    <p className="text-white font-medium">{o.username}</p>
                    <p className="text-gray-500 text-xs">{o.email}</p>
                  </td>
                  <td className="py-4 text-gray-400 max-w-xs truncate">
                    {o.items.map((item: any) => item.title).join(', ')}
                  </td>
                  <td className="py-4 text-gray-500">
                    {new Date(o.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-4 text-right text-white font-black">
                    PKR {o.total_amount.toFixed(2)}
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={() => setActiveChatOrderId(o.id)}
                      className="bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      Open Chat
                    </button>
                  </td>
                </tr>
              ))}
              {allOrders.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chat Modal */}
      <AnimatePresence>
        {activeChatOrderId && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setActiveChatOrderId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-4xl relative z-10 overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div>
                  <h2 className="text-xl font-black text-white">CHAT WITH CUSTOMER</h2>
                  <p className="text-xs text-gray-500">Order #{activeChatOrderId}</p>
                </div>
                <button 
                  onClick={() => setActiveChatOrderId(null)}
                  className="p-2 text-gray-500 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6">
                <ChatBox orderId={activeChatOrderId} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Verify = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const [code, setCode] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [isResending, setIsResending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json();
      if (res.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 2500);
      } else {
        setError(data.message || 'Invalid verification code');
      }
    } catch (err) {
      setError('An error occurred during verification');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      const res = await fetch('/api/auth/resend-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      alert(data.message || 'Code resent');
    } catch (err) {
      alert('Failed to resend code');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 relative">
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-indigo-500/30 p-10 rounded-[2.5rem] max-w-sm w-full text-center shadow-2xl shadow-indigo-500/20"
            >
              <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-10 h-10 text-indigo-500" />
              </div>
              <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase">Success!</h3>
              <p className="text-gray-400 leading-relaxed">
                Your account has been successfully created and verified.
              </p>
              <div className="mt-8 flex items-center justify-center gap-3 text-indigo-400 font-bold text-sm uppercase tracking-widest">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Redirecting to login...
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900/50 border border-white/10 p-10 rounded-3xl w-full max-w-md backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <ShieldCheck className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">Verify Email</h2>
          <p className="text-gray-500 mt-2">Enter the 6-digit code sent to <br/><span className="text-indigo-400 font-bold">{email}</span></p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10, x: 0 }}
                animate={{ opacity: 1, y: 0, x: [0, -10, 10, -10, 10, 0] }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl text-red-500 text-xs font-bold text-center uppercase tracking-widest"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 text-center">Verification Code</label>
            <input
              type="text"
              value={code}
              onChange={e => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                if (error) setError(null);
              }}
              className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white text-center text-3xl font-black tracking-[10px] focus:outline-none transition-all ${error ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'}`}
              placeholder="000000"
              required
            />
          </div>
          <button 
            disabled={isLoading || code.length !== 6}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'VERIFY ACCOUNT'}
          </button>
        </form>
        <div className="text-center mt-8">
          <button 
            onClick={handleResend}
            disabled={isResending}
            className="text-sm text-gray-500 hover:text-indigo-400 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            {isResending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Didn't receive the code? <span className="font-bold underline">Resend</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = React.useState<any>(null);
  const [games, setGames] = React.useState([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingGame, setEditingGame] = React.useState<any>(null);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    price: 0,
    discount_price: 0,
    image_url: '',
    category: 'Action',
    is_featured: 0,
    is_trending: 0,
    system_requirements: ''
  });
  const [homeBannerUrl, setHomeBannerUrl] = React.useState('');
  const [userSearch, setUserSearch] = React.useState('');
  const [searchResults, setSearchResults] = React.useState<any[]>([]);
  const [isSearching, setIsSearching] = React.useState(false);
  const [gameSearch, setGameSearch] = React.useState('');

  const fetchData = () => {
    fetch('/api/admin/stats').then(res => res.json()).then(setStats);
    fetch('/api/games?limit=1000').then(res => res.json()).then(data => setGames(data.games || []));
    fetch('/api/settings/home_banner_url').then(res => res.json()).then(data => {
      if (data.value) setHomeBannerUrl(data.value);
    });
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this game?')) {
      const res = await fetch(`/api/admin/games/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchData();
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to delete game');
      }
    }
  };

  const handleEdit = (game: any) => {
    setEditingGame(game);
    setFormData({
      title: game.title,
      description: game.description || '',
      price: game.price,
      discount_price: game.discount_price,
      image_url: game.image_url,
      category: game.category,
      is_featured: game.is_featured || 0,
      is_trending: game.is_trending || 0,
      system_requirements: game.system_requirements || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingGame ? `/api/admin/games/${editingGame.id}` : '/api/admin/games';
    const method = editingGame ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      setIsModalOpen(false);
      setEditingGame(null);
      setFormData({ title: '', description: '', price: 0, discount_price: 0, image_url: '', category: 'Action', is_featured: 0, is_trending: 0, system_requirements: '' });
      fetchData();
    }
  };

  const handleUpdateBanner = async () => {
    const res = await fetch('/api/settings/home_banner_url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: homeBannerUrl })
    });
    if (res.ok) {
      alert('Banner updated successfully!');
    }
  };

  React.useEffect(() => {
    if (userSearch.length > 2) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        fetch(`/api/admin/users/search?email=${userSearch}`)
          .then(res => res.json())
          .then(data => {
            setSearchResults(data);
            setIsSearching(false);
          });
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [userSearch]);

  const handlePromote = async (userId: number) => {
    if (confirm('Are you sure you want to promote this user to Admin?')) {
      const res = await fetch(`/api/admin/users/${userId}/promote`, { method: 'POST' });
      if (res.ok) {
        alert('User promoted to Admin successfully!');
        setUserSearch('');
        setSearchResults([]);
        fetchData();
      }
    }
  };

  if (!stats) return <div className="p-20 text-center text-white">Loading Admin...</div>;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'games', label: 'Game Inventory', icon: Gamepad2 },
    { id: 'customization', label: 'Site Customization', icon: Palette },
    { id: 'users', label: 'User Management', icon: Users },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-2">
            <h1 className="text-2xl font-black text-white mb-8 tracking-tight uppercase">Dashboard</h1>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl text-sm font-bold transition-all relative group ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </div>
                {item.id === 'orders' && stats.pendingOrders > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg shadow-red-500/40"
                  >
                    {stats.pendingOrders}
                  </motion.span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-12">
                  <h2 className="text-3xl font-black text-white tracking-tight uppercase">Overview</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { label: 'Total Revenue', value: `PKR ${stats.revenue.toFixed(2)}`, color: 'text-emerald-400' },
                      { label: 'Active Users', value: stats.users, color: 'text-indigo-400' },
                      { label: 'Games in Store', value: stats.games, color: 'text-purple-400' }
                    ].map((s, i) => (
                      <div key={i} className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">{s.label}</p>
                        <p className={`text-4xl font-black ${s.color}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                    <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tight">Recent Activity</h3>
                    <div className="space-y-4">
                      {stats.recentOrders?.map((order: any) => (
                        <div key={order.id} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                          <div>
                            <p className="text-white font-bold text-sm">Order #{order.id}</p>
                            <p className="text-gray-500 text-xs">{new Date(order.created_at).toLocaleDateString()}</p>
                          </div>
                          <p className="text-emerald-400 font-bold">PKR {order.total_amount}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-white tracking-tight uppercase">Order Management</h2>
                    <Link 
                      to="/admin/orders" 
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
                    >
                      View Full Order List <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                    <p className="text-gray-400 leading-relaxed mb-6">
                      Access the complete order database to manage customer transactions, verify payments, and provide direct support through the integrated chat system.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-indigo-400 font-bold mb-1">Pending Support</p>
                        <p className="text-2xl font-black text-white">12 Messages</p>
                      </div>
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-emerald-400 font-bold mb-1">Completed Today</p>
                        <p className="text-2xl font-black text-white">8 Orders</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'games' && (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <h2 className="text-3xl font-black text-white tracking-tight uppercase">Game Inventory</h2>
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                      <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input 
                          type="text"
                          value={gameSearch}
                          onChange={(e) => setGameSearch(e.target.value)}
                          placeholder="Search inventory..."
                          className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                      <button 
                        onClick={() => { setEditingGame(null); setFormData({ title: '', description: '', price: 0, discount_price: 0, image_url: '', category: 'Action', is_featured: 0, is_trending: 0, system_requirements: '' }); setIsModalOpen(true); }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4" /> Add New Game
                      </button>
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-white/5 bg-white/5">
                            <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Game</th>
                            <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Category</th>
                            <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Price</th>
                            <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {games.filter((g: any) => g.title.toLowerCase().includes(gameSearch.toLowerCase())).map((g: any) => (
                            <motion.tr 
                              key={g.id} 
                              whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.05)" }}
                              className="transition-colors cursor-default"
                            >
                              <td className="px-8 py-4">
                                <div className="flex items-center gap-4">
                                  <img src={g.image_url} className="w-10 h-14 object-cover rounded-lg shadow-lg" referrerPolicy="no-referrer" />
                                  <p className="text-white font-bold">{g.title}</p>
                                </div>
                              </td>
                              <td className="px-8 py-4">
                                <span className="bg-white/5 text-gray-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase">{g.category}</span>
                              </td>
                              <td className="px-8 py-4">
                                <p className="text-emerald-400 font-bold text-sm">PKR {g.discount_price}</p>
                              </td>
                              <td className="px-8 py-4 text-right">
                                <div className="flex justify-end gap-4">
                                  <button onClick={() => handleEdit(g)} className="text-indigo-400 hover:text-indigo-300 text-xs font-bold uppercase tracking-wider">Edit</button>
                                  <button onClick={() => handleDelete(g.id)} className="text-red-500 hover:text-red-400 text-xs font-bold uppercase tracking-wider">Delete</button>
                                </div>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'customization' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-white tracking-tight uppercase">Site Customization</h2>
                  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                    <h3 className="text-xl font-bold text-white mb-6">Home Hero Banner</h3>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest">Banner Image URL</label>
                        <div className="flex gap-4">
                          <input 
                            type="text" 
                            value={homeBannerUrl}
                            onChange={(e) => setHomeBannerUrl(e.target.value)}
                            className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500"
                            placeholder="https://example.com/banner.jpg"
                          />
                          <button 
                            onClick={handleUpdateBanner}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl text-sm font-bold transition-all"
                          >
                            Update
                          </button>
                        </div>
                      </div>
                      <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                        <p className="text-xs text-indigo-300 leading-relaxed italic">
                          Tip: Use a high-resolution image (1920x1080) for the best visual impact on the home page.
                        </p>
                      </div>
                      {homeBannerUrl && (
                        <div className="mt-8">
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Preview</p>
                          <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
                            <img src={homeBannerUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'users' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-white tracking-tight uppercase">User Management</h2>
                  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                    <p className="text-gray-400 text-sm mb-8">Search for registered users to manage their roles and permissions. Promoting a user to Admin grants them full access to this dashboard.</p>
                    <div className="relative">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input 
                          type="text" 
                          value={userSearch}
                          onChange={(e) => setUserSearch(e.target.value)}
                          className="w-full bg-black/50 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all"
                          placeholder="Search user by email address..."
                        />
                      </div>

                      <AnimatePresence>
                        {(searchResults.length > 0 || isSearching) && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute z-50 left-0 right-0 mt-4 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
                          >
                            {isSearching ? (
                              <div className="p-8 text-center text-gray-500 text-sm flex items-center justify-center gap-3">
                                <RefreshCw className="w-4 h-4 animate-spin" /> Searching database...
                              </div>
                            ) : (
                              <div className="divide-y divide-white/5">
                                {searchResults.map((user) => (
                                  <button
                                    key={user.id}
                                    onClick={() => handlePromote(user.id)}
                                    className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors text-left group"
                                  >
                                    <div>
                                      <p className="text-white font-bold text-base">{user.username}</p>
                                      <p className="text-gray-500 text-sm">{user.email}</p>
                                    </div>
                                    <div className="bg-indigo-600/10 text-indigo-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                      Promote to Admin
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>


      {/* Game Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-white/10 p-8 rounded-3xl w-full max-w-lg relative z-10"
            >
              <h2 className="text-2xl font-black text-white mb-8">{editingGame ? 'EDIT GAME' : 'ADD NEW GAME'}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Title</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Description</label>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">System Requirements</label>
                  <textarea 
                    value={formData.system_requirements}
                    onChange={e => setFormData({...formData, system_requirements: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 min-h-[100px]"
                    placeholder="OS: Windows 10, Processor: i5..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Price (PKR)</label>
                    <input 
                      type="number" step="0.01" required
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Discount Price (PKR)</label>
                    <input 
                      type="number" step="0.01" required
                      value={formData.discount_price}
                      onChange={e => setFormData({...formData, discount_price: parseFloat(e.target.value)})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Category</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  >
                    {['Action', 'RPG', 'Horror', 'Open World', 'Strategy', 'Indie'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Image URL</label>
                  <input 
                    required
                    value={formData.image_url}
                    onChange={e => setFormData({...formData, image_url: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox"
                      checked={formData.is_featured === 1}
                      onChange={e => setFormData({...formData, is_featured: e.target.checked ? 1 : 0})}
                      className="w-5 h-5 rounded border-white/10 bg-black/50 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors uppercase">Featured</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox"
                      checked={formData.is_trending === 1}
                      onChange={e => setFormData({...formData, is_trending: e.target.checked ? 1 : 0})}
                      className="w-5 h-5 rounded border-white/10 bg-black/50 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors uppercase">Trending</span>
                  </label>
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-4 rounded-2xl transition-all"
                  >
                    CANCEL
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20"
                  >
                    {editingGame ? 'UPDATE' : 'CREATE'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

const Contact = () => {
  const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase">Get in <span className="text-indigo-500">Touch</span></h1>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed">
            Have a question about an order, a game, or just want to say hi? Our team is here to help you 24/7. 
            Fill out the form and we'll get back to you as soon as possible.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="bg-indigo-600/20 p-4 rounded-2xl group-hover:bg-indigo-600 transition-colors">
                <Mail className="w-6 h-6 text-indigo-500 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-1">Email Us</h3>
                <p className="text-gray-500">support@nexusgames.com</p>
                <p className="text-gray-500 text-sm">Average response time: 2 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="bg-indigo-600/20 p-4 rounded-2xl group-hover:bg-indigo-600 transition-colors">
                <Phone className="w-6 h-6 text-indigo-500 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-1">Call Us</h3>
                <p className="text-gray-500">+92 (300) 123-4567</p>
                <p className="text-gray-500 text-sm">Mon-Fri, 9am - 6pm PKT</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="bg-indigo-600/20 p-4 rounded-2xl group-hover:bg-indigo-600 transition-colors">
                <MapPin className="w-6 h-6 text-indigo-500 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-1">Our Office</h3>
                <p className="text-gray-500">Nexus Tower, Block 4, Gulshan-e-Iqbal</p>
                <p className="text-gray-500 text-sm">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900/50 border border-white/10 p-8 sm:p-12 rounded-3xl backdrop-blur-xl shadow-2xl shadow-indigo-500/5"
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="bg-emerald-500/20 p-6 rounded-full mb-6">
                <ShieldCheck className="w-12 h-12 text-emerald-500" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4 uppercase">Message Sent!</h2>
              <p className="text-gray-500 mb-8">Thank you for reaching out. We've received your message and will get back to you shortly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-xl font-bold transition-all"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Full Name</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Email Address</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Subject</label>
                <input 
                  required
                  type="text"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  placeholder="How can we help?"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Message</label>
                <textarea 
                  required
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us more about your inquiry..."
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 min-h-[150px] transition-all"
                />
              </div>
              <button 
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    SEND MESSAGE
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const About = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <Breadcrumbs items={[{ label: 'About Us' }]} />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h1 className="text-6xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          Premium Gaming <br />
          <span className="text-indigo-500">Accessible to All</span>
        </h1>
        <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
          <p>
            Welcome to <span className="text-white font-bold">Nexus Games</span>, your number one source for all things gaming. 
            We're dedicated to giving you the very best of digital entertainment, with a focus on affordability, 
            security, and instant delivery.
          </p>
          <p className="bg-indigo-600/10 border-l-4 border-indigo-500 p-6 rounded-r-2xl italic text-white">
            "Our specialty is providing <span className="text-indigo-400 font-bold underline">Steam Offline Games</span> at the cheapest prices in the market. 
            We believe that everyone should have the chance to play the latest AAA titles without paying premium prices."
          </p>
          <p>
            Founded in 2024, Nexus Games has come a long way from its beginnings. When we first started out, 
            our passion for gaming drove us to do tons of research so that Nexus Games can offer you 
            the world's most advanced gaming library at a fraction of the cost.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-12">
          <div>
            <h4 className="text-white font-black text-3xl mb-1">10k+</h4>
            <p className="text-gray-500 text-sm uppercase tracking-widest">Happy Gamers</p>
          </div>
          <div>
            <h4 className="text-white font-black text-3xl mb-1">500+</h4>
            <p className="text-gray-500 text-sm uppercase tracking-widest">AAA Titles</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full" />
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000" 
          alt="Gaming Setup" 
          className="relative rounded-3xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-8 left-8 right-8 bg-black/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-bold">Instant Access</p>
              <p className="text-gray-500 text-xs">Get your keys within minutes</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

const FAQ = () => {
  const faqs = [
    {
      q: "When will I receive my game details after ordering?",
      a: "After placing your order, you will receive the Steam username and password for your game within 15 minutes. You can find these details in your Order History or by chatting with our support team in the Order Details page.",
      icon: <Clock className="w-5 h-5" />
    },
    {
      q: "What are Steam Offline Games?",
      a: "Steam Offline Games are shared accounts that allow you to play the full game in offline mode. This is how we are able to provide the latest AAA titles at such low prices.",
      icon: <Info className="w-5 h-5" />
    },
    {
      q: "Is it safe to use these accounts?",
      a: "Yes, absolutely. All our accounts are verified and secured. We provide full instructions on how to log in and switch to offline mode safely.",
      icon: <ShieldCheck className="w-5 h-5" />
    },
    {
      q: "Can I play online multiplayer?",
      a: "No, these specific cheap deals are for offline story mode only. If you wish to play online, you would need to purchase a global key at a higher price.",
      icon: <Lock className="w-5 h-5" />
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'FAQ' }]} />
      
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-white mb-4 tracking-tighter uppercase">Common <span className="text-indigo-500">Questions</span></h1>
        <p className="text-gray-500">Everything you need to know about our services and delivery.</p>
      </div>

      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl hover:border-indigo-500/50 transition-all group"
          >
            <div className="flex items-start gap-6">
              <div className="bg-indigo-600/20 p-3 rounded-xl text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {faq.icon}
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-3">{faq.q}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 bg-indigo-600 p-12 rounded-3xl text-center relative overflow-hidden group">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
        <h2 className="text-3xl font-black text-white mb-4 uppercase relative z-10">Still have questions?</h2>
        <p className="text-indigo-100 mb-8 relative z-10">Our support team is available 24/7 to assist you with any inquiries.</p>
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-black hover:bg-indigo-50 transition-all relative z-10"
        >
          CONTACT SUPPORT
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

const InfoPage = ({ title }: { title: string }) => (
  <div className="max-w-4xl mx-auto px-4 py-24 text-center">
    <h1 className="text-4xl font-black text-white mb-8 tracking-tight uppercase">{title}</h1>
    <p className="text-gray-500 text-lg leading-relaxed">
      This page is currently under maintenance. We are working hard to bring you the best gaming experience. 
      Please check back later or visit our <Link to="/store" className="text-indigo-400 font-bold hover:underline">Store</Link> for the latest deals.
    </p>
  </div>
);

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-indigo-500 selection:text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/order/:id" element={<OrderDetails />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/store" element={<Store />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/game/:id" element={<GameDetails />} />
              <Route path="/categories" element={<Store />} />
              <Route path="/about" element={<About />} />
              <Route path="/deals" element={<Store />} />
              <Route path="/new" element={<Store />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/terms" element={<InfoPage title="Terms & Conditions" />} />
              <Route path="/privacy" element={<InfoPage title="Privacy Policy" />} />
              <Route path="/wishlist" element={<Dashboard />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="*" element={<InfoPage title="404 - Page Not Found" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
