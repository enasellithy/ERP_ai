import * as React from "react";

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-border border-r p-4 hidden lg:block">
      <nav className="space-y-2">
        <a href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-white">
          <span>Dashboard</span>
        </a>
        <a href="/users" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent">
          <span>Users</span>
        </a>
        <a href="/roles" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent">
          <span>Roles</span>
        </a>
        <a href="/permissions" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent">
          <span>Permissions</span>
        </a>
      </nav>
    </aside>
  );
};

export const Navbar = ({ user, onLogout, onLocaleChange }: any) => {
  return (
    <header className="sticky top-0 z-20 bg-background border-b px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">ERP Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <select
          defaultValue="en"
          onChange={(e) => onLocaleChange(e.target.value as "en" | "ar")}
          className="text-sm border rounded px-2 py-1"
        >
          <option value="en">English</option>
          <option value="ar">العربية</option>
        </select>
        <span className="text-sm text-muted-foreground">{user?.name}</span>
        <button onClick={onLogout} className="text-sm text-danger hover:underline">
          Logout
        </button>
      </div>
    </header>
  );
};
