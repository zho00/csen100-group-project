import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useTranslation } from 'react-i18next';
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  
  return (
    <html lang={i18n.language || 'en'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000
        }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button 
              onClick={() => {
                i18n.changeLanguage('en');
                localStorage.setItem('language', 'en');
              }}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'en' ? '#840132' : 'transparent',
                color: i18n.language === 'en' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              EN
            </button>
            <button 
              onClick={() => {
                i18n.changeLanguage('ar');
                localStorage.setItem('language', 'ar');
              }}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'ar' ? '#840132' : 'transparent',
                color: i18n.language === 'ar' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              عربي
            </button>
            <button 
              onClick={() => {
                i18n.changeLanguage('gr');
                localStorage.setItem('language', 'gr');
              }}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'gr' ? '#840132' : 'transparent',
                color: i18n.language === 'gr' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ΕΛ
            </button>
          </div>
        </div>
        {children}
        <ScrollRestoration />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const saved = localStorage.getItem("theme") || "light";
              document.documentElement.setAttribute("data-theme", saved);
            `,
          }}
        />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}