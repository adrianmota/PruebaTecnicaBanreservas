# WebSiteBanreservas

## Descripción
Aplicación web diseñada para la gestión de empleados.

## Pre-requisitos

Antes de ejecutar el proyecto, asegúrate de tener instalado lo siguiente:

- .NET 8  
- Node.js 24.14.0  
- SQL Server  
- SQL Server Management Studio (SSMS)  
- Visual Studio 2022 o posterior  
- Visual Studio Code

## Base de Datos

Para configurar la base de datos:

1. Abrir **SQL Server Management Studio (SSMS)**  
2. Ejecutar el archivo:

```sql
database script.sql
```

## Backend

En caso de realizar cambios en la base de datos, ejecutar el siguiente comando para actualizar los modelos en el API:

```powershell
Scaffold-DbContext "Server=LENOVO-IDEAPAD;Database=TechnicalTestDB;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -OutputDir Models
```

### Ejecución del API

1. Abrir la solución en Visual Studio
2. Ejecutar el proyecto: **WebApiBanreservas**

## Frontend

1. Abrir una terminal
2. Navegar al directorio del proyecto: **WebSiteBanreservas**
3. Ejecutar los siguientes comandos:

```bash
npm install
npm run dev
```

Acceder a la aplicación desde http://localhost:5173