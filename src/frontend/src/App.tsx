import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import GamePage from './pages/GamePage';
import MenuPage from './pages/MenuPage';

const rootRoute = createRootRoute();

const menuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: MenuPage,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game',
  component: GamePage,
});

const routeTree = rootRoute.addChildren([menuRoute, gameRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
