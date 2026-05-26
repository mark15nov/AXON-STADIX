# STADIX — Axon Mockup

Maqueta del portal **STADIX Lifestyle & Productions**.

Casa de lujo a 600m del Estadio Azteca · una sola app con dos vistas según el rol del usuario.

---

## 🚀 Instalación

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

Para build de producción:

```bash
npm run build
npm run preview
```

---

## 🔑 Accesos demo

| Correo                    | Rol     | Lleva a |
|---------------------------|---------|---------|
| `admin@stadix.com`        | Admin   | `/admin` |
| `s.petrov@volna.ru`       | Huésped | `/casa` (Luxe Loft) |
| `p.hoffmann@altamont.de`  | Huésped | `/casa` (Main Villa) |

Puedes pulsar cualquiera de las tarjetas demo en `/login`.

🔓 **Contraseña Secret Room:** `azteca1986`

---

## 🗂️ Estructura

```
src/
├── App.jsx                  # Router + protección por rol
├── context/AuthContext.jsx  # Login demo + sesión
├── data/                    # Catálogo, reservas, pedidos, proveedores
├── components/
│   ├── layout/              # AdminLayout (sidebar) · ClientLayout (topbar)
│   └── ui/                  # Logo · ServiceArt (SVG abstractos)
└── pages/
    ├── Landing.jsx          # Home con la Gran Bifurcación
    ├── Login.jsx            # Acceso por rol
    ├── admin/               # Dashboard · Reservas · Pedidos · Catálogo · Proveedores
    └── client/              # Home · Lifestyle · Business · Servicio · Mis pedidos · Secret Room
```

---

## 🎨 Sistema de diseño

**Paleta** — Blanco hueso · Bronce · Grafito
- `--bone` `#F5F1EA` (fondos)
- `--bronze` `#A8845C` (acentos)
- `--graphite` `#1F1E1B` (texto, contraste)

**Tipografía**
- `Cormorant Garamond` — display y editorial
- `Inter` — UI, datos

**Tono** — minimalista, editorial, lujoso. Líneas finas, mucho aire, italiana ocasional, mayúsculas con tracking.

---

## 📐 Flujos cubiertos

### Vista huésped (`/casa`)
- Tu estancia con datos de la reserva
- Catálogo Lifestyle / Business con filtros por categoría
- Detalle de servicio con formulario de solicitud
- Mis pedidos con timeline
- The Secret Room (acceso con contraseña + carta de la semana)

### Vista admin (`/admin`)
- Dashboard con KPIs, agenda del día, gráfica de ocupación y top servicios
- Reservas en lista o calendario, con filtros por estado
- Pedidos en kanban (Solicitado → Confirmado → En curso → Completado) + asignación de proveedor
- Catálogo de servicios con toggle activo/inactivo
- Proveedores con modal de detalle y formulario de alta

---

## 🛠 Stack

- **Vite** 5 + **React** 18
- **React Router** 6
- Estilos: CSS puro con variables (sin Tailwind, sin librerías extra)
- 0 dependencias innecesarias — listo para personalizar
