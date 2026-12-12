import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

interface RouterContextValue {
  path: string;
  preselectedService: string | null;
  navigate: (to: string, options?: { service?: string }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  preselectedService: null,
  navigate: () => {},
});

const normalizePath = (raw: string): string => {
  if (!raw || raw === '') return '/';
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { service?: string }) => {
    const target = normalizePath(to);
    if (options?.service) {
      setPreselectedService(options.service);
    }
    if (target !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', target);
      setPath(target);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <RouterContext.Provider value={{ path, preselectedService, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  service?: string;
}

export const AppLink: React.FC<LinkProps> = ({ to, service, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onClick?.(e);
    navigate(to, service ? { service } : undefined);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
