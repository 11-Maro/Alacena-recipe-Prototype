import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Recetas } from './pages/Recetas';
import { Perfil } from './pages/Perfil';
import { DetalleReceta } from './pages/DetalleReceta';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Recetas },
      { path: 'perfil', Component: Perfil },
      { path: 'receta/:id', Component: DetalleReceta },
    ],
  },
]);
