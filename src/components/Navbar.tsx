import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@juristr/tusky-design';
import { LogIn, LogOut, ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../lib/cart-context';
import { getStoredUser, isLoggedIn, logout } from '../lib/data-access-auth';

export function Navbar() {
  const { count } = useCart();
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const user = getStoredUser();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-bold text-gray-900">
          <Store className="text-indigo-600" size={22} />
          <span className="text-lg">PolyShop</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative inline-flex items-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Cart"
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          {loggedIn ? (
            <div className="flex items-center gap-2">
              {user?.name && (
                <span className="hidden text-sm text-gray-600 sm:inline">
                  {user.name}
                </span>
              )}
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<LogOut size={16} />}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="sm" leftIcon={<LogIn size={16} />}>
                Login
              </Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
