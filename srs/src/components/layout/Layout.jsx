import React from 'react';
import Navbar from '../ui/navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 w-full">
        {children}
      </main>

      <footer className="w-full bg-card border-t border-border mt-auto py-6 px-6">
        <div className="w-full text-center text-muted-foreground text-sm">
          <p>&copy; 2025 Government Front Desk Employee Hiring System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
