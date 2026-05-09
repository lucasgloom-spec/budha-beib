# Budha Beib — Dashboard

Dashboard personal con Kanban y Cuenta Corriente.

## Estructura del proyecto

```
budha-beib/
├── index.html              # Estructura HTML principal
├── css/
│   └── styles.css          # Estilos y variables de diseño
└── js/
    ├── storage.js          # Capa de persistencia (localStorage)
    ├── kanban.js           # Lógica del tablero Kanban
    ├── cuentaCorriente.js  # Lógica de la cuenta corriente
    └── app.js              # Punto de entrada, inicialización y tabs
```

## Cómo usarlo

1. Abrí `index.html` directamente en cualquier navegador — no necesitás instalar nada.
2. Los datos se guardan automáticamente en el `localStorage` del navegador.

## Para deployar en Vercel

1. Creá una cuenta en [vercel.com](https://vercel.com)
2. Subí la carpeta del proyecto a un repositorio en GitHub
3. En Vercel, hacé click en "Add New Project" y seleccioná el repo
4. Vercel lo detecta como sitio estático y lo publica automáticamente

## Stack técnico

- HTML / CSS / JavaScript vanilla (sin frameworks)
- `localStorage` para persistencia de datos entre sesiones
- Google Fonts: DM Sans + DM Mono
- Compatible con modo oscuro automático via `prefers-color-scheme`
