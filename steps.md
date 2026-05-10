Top-level folders are used to organize your application's code and static assets.

app 	App Router
pages 	Pages Router
public	 Static assets to be served
src. 	Optional application source folder

Top-level files
Top-level files are used to configure your application, manage dependencies, run proxy, integrate monitoring tools, and define environment variables.
Next.js	
next.config.js  	Configuration file for Next.js
package.json	 Project dependencies and scripts
instrumentation.ts	 OpenTelemetry and Instrumentation file
proxy.ts	 Next.js request proxy
.env	 Environment variables (should not be tracked by version control)
.env.local	 Local environment variables (should not be tracked by version control)
.env.production	Production environment variables (should not be tracked by version control)
.env.development	Development environment variables (should not be tracked by version control)
eslint.config.mjs	Configuration file for ESLint
.gitignore	Git files and folders to ignore
next-env.d.ts	TypeScript declaration file for Next.js (should not be tracked by version control)
tsconfig.json	Configuration file for TypeScript
jsconfig.json	Configuration file for JavaScript


## Routing Files
Add page to expose a route, layout for shared UI such as header, nav, or footer, loading for skeletons, error for error boundaries, and route for APIs.
 - layout   Layout 
 - page   page 
 - loading  loading ui
 - not-found   Not FoundUi
 - error   Error UI  
 - global-error. Global error 
 - route  Api endpoints
 - template   Re-rendeed layout 
 - defult      parallel route fallback page

 ## Nested routes
Folders define URL segments. Nesting folders nests segments. Layouts at any level wrap their child segments. A route becomes public when a page or route file exists.
- Path	URL pattern	Notes
- app/layout.tsx	—	Root layout wraps all routes
- app/blog/layout.tsx	—	Wraps /blog and descendants
- app/page.tsx	/	Public route
- app/blog/page.tsx	/blog	Public route
- app/blog/authors/page.tsx	/blog/authors	Public route

app/about/page.jsx
- Nested Route
app/dashboard/settings/page.jsx
- Dynamic Route
app/products/[id]/page.jsx

- Route Groups
app/(marketing)/about/page.jsx
- Layouts
app/(dashboard)/layout.jsx


## SSR server side rending
HTML generated per request on the server. Best for personalised, real-time pages (dashboards, news feeds) 
 ## SSG Static Site Generation
HTML pre-built at build time. Best for blogs, docs, marketing pages — ultra-fast CDN delivery
## ISR Incremental Static Regeneration
SSG + background re-generation at a time interval. The sweet spot: fast AND fresh
## CSR Client-Side Rendering
React default: JS runs in browser. Use for highly interactive UI that doesn't need SEO
