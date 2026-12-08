# Nexo Ciudadano

> **Software que conecta comunidades** — Desarrollado por **CivicaTech Soluciones**.

Plataforma móvil y multiplataforma construida con **Expo** y **React Native** para acercar la participación vecinal, el seguimiento de reportes mediante folios, la consulta de información comunitaria, las campañas de recolección y la vinculación entre ciudadanos e instituciones.

## Equipo de Desarrollo (CivicaTech Soluciones)

* **Abril Ximena Domínguez Santiago**
* **Karen Elodia Cruz Alor**
* **Natalia Pérez López**
* **Julio César Hernández López**

## Funcionalidades Principales

* **Registro con perfil diferenciado:** Selección entre cuenta de **Ciudadano** o **Perfil Institucional** (con captura de institución asociada).
* **Panel principal (`HomeDashboardScreen`) con consulta de folios:** Búsqueda y filtrado rápido de folios comunitarios, manteniendo limpia la cabecera y el menú de perfil en el botón de iniciales.
* **Navegación inferior unificada (`BottomNavBar`):** Componente compartido para desplazarse de forma consistente entre las vistas principales sin barras duplicadas.
* **Campañas de recolección y participación:** Seguimiento y registro de actividades comunitarias y reportes vecinales.
* **Estadísticas comunitarias:** Visualización de indicadores y avances de participación o atención.

## Entorno y Dependencias Clave

El proyecto se ha trabajado utilizando **Expo**, **React Native**, **TypeScript** y **Bun** como gestor/entorno para instalar o ejecutar comandos del proyecto.

### Dependencias Funcionales Destacadas

* **`expo-clipboard` (`~58.0.4`):** Copiar códigos de folio o datos de referencia al portapapeles.
* **`expo-image-picker` (`~58.0.10`):** Seleccionar o capturar imágenes (por ejemplo, evidencias en reportes o campañas).
* **`expo-linear-gradient` (`~58.0.4`):** Aplicar degradados de color en encabezados, tarjetas o fondos de la interfaz.
* **`expo-image` (`~58.0.19`):** Mostrar logotipos y gráficos de forma optimizada.
* **`@expo/vector-icons` (`^15.0.2`):** Iconos (`Ionicons`, etc.) en la navegación inferior, botones y tarjetas.
* **`expo-router` (`~58.0.33`):** Navegación entre pantallas basada en archivos.

### Instalación y Ejecución (con Bun o npm)

```bash
# Instalar dependencias
bun install
# o con npm: npm install

# Iniciar Expo
bunx expo start
# o con npx: npx expo start