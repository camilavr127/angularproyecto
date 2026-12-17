# Veterinaria Frontend

Frontend en **Angular 22** (standalone, CSS plano, sin SSR) para el backend
`veterinaria-api` (Spring Boot 4.1.2 + JWT + RBAC).

## Requisitos

- Node.js 22.22.3 o superior.
- Angular CLI 22: `npm install -g @angular/cli@22`.
- Backend corriendo en `http://localhost:8080` (ver `veterinaria-api`).

## Ejecutar

```bash
npm install
ng serve
```

Abre http://localhost:4200.

## Estructura por capas

| Carpeta | Responsabilidad |
|---|---|
| `src/app/core` | Modelos, servicios (HttpClient), interceptores (JWT y errores) y guards |
| `src/app/shared` | Directivas personalizadas reutilizables |
| `src/app/layout` | Componente de barra de navegación |
| `src/app/features` | Pantallas por dominio: auth, duenos, mascotas, historia-clinica |

## Funcionalidades

- Login y registro contra `/api/auth/*`; el token JWT se guarda en el
  navegador y se adjunta automáticamente en cada solicitud.
- RBAC en la UI: los botones de creación, edición y eliminación solo se
  muestran al rol ADMIN (directiva estructural `*appSoloAdmin`).
- CRUD de dueños y mascotas; historia clínica con registro de consultas
  (MongoDB a través del backend).
