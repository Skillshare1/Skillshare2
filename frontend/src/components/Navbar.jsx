// src/components/Navbar.jsx
import React from 'react';
import { usePrivy } from '@privy-io/react-auth';

export default function Navbar({ onPostClick }) {
  const { authenticated, user, login, logout } = usePrivy();
  const w = user?.wallet?.address
    ? `${user.wallet.address.slice(0,4)}...${user.wallet.address.slice(-4)}`
    : '';

  return (
    <nav className="flex justify-between items-center p-4 bg-black shadow-md border-b border-gray-800">
      <div className="text-xl font-bold tracking-wide">SkillSnap</div>
      <div className="flex space-x-4">
        {authenticated && (
          <button onClick={onPostClick} className="bg-white text-black px-4 py-1 rounded">
            Post Task
          </button>
        )}
        {authenticated ? (
          <button onClick={logout} className="bg-white text-black px-4 py-1 rounded">
            {w} Connected
          </button>
        ) : (
          <button onClick={login} className="bg-white text-black px-4 py-1 rounded">
            Connect Wallet
          </button>
        )}
      </div>
    </nav>
  );
}
