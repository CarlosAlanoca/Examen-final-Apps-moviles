# Contact Us — Examen del Tercer Parcial

Aplicación móvil desarrollada con **React Native + Expo** que reproduce el diseño
*Contact Us* de Figma, aplicando la metodología **Atomic Design**.

![Pantalla Contact Us](docs/img/app-contact-us.png)

## Tecnologías

- Expo SDK 58 y React Native 0.88
- TypeScript
- Expo Router (navegación basada en archivos)
- Montserrat (Google Fonts)
- `@expo/vector-icons` (Material Icons, Font Awesome, Ionicons)

## Estructura del proyecto

```
src/
├── app/                      # Rutas de Expo Router (páginas)
│   ├── _layout.tsx           # Layout raíz y carga de tipografías
│   └── index.tsx             # Página "Contact Us"
├── components/
│   ├── atoms/                # Átomos
│   │   ├── AppIcon/
│   │   ├── AppText/
│   │   ├── IconButton/
│   │   └── SocialButton/     # Componente 2
│   ├── molecules/            # Moléculas
│   │   ├── InfoItem/         # Componente 1
│   │   ├── ScreenHeader/
│   │   └── SocialLinks/
│   └── organisms/            # Organismos
│       └── ContactInfo/
├── data/                     # Contenido de la pantalla
└── theme/                    # Colores, tipografía y espaciados
```

Cada componente vive en su propia carpeta con su archivo de estilos y su
`index.ts` de exportación, para mantener los imports ordenados.

## Cómo ejecutar el proyecto

```bash
npm install
npx expo start
```

Luego se escanea el código QR con la aplicación **Expo Go** desde el teléfono.
También se puede abrir en el navegador con:

```bash
npx expo start --web
```

## Componentes

| Componente | Nivel | Descripción |
| --- | --- | --- |
| `AppText` | Átomo | Textos con la tipografía y jerarquía del diseño |
| `AppIcon` | Átomo | Íconos de las distintas familias unificados |
| `IconButton` | Átomo | Botón cuadrado morado del header |
| `SocialButton` | Átomo | Botón circular de red social (Twitter, Facebook, Instagram) |
| `InfoItem` | Molécula | Fila de ícono + texto con un dato de contacto |
| `ScreenHeader` | Molécula | Barra superior con botón de regreso y título |
| `SocialLinks` | Molécula | Fila con las tres redes sociales |
| `ContactInfo` | Organismo | Bloque con los datos de contacto |
| `ContactUsPage` | Página | Vista completa de la pantalla |

## Diseño

Diseño original en Figma: [Contact Us](https://www.figma.com/design/pPbnuDEFinBBbOrZvoT2xu/Sin-t%C3%ADtulo?node-id=0-1)

La documentación completa del examen (pasos, capturas y atomic design) está en
[`docs/Documentacion-Examen.docx`](docs/Documentacion-Examen.docx).
