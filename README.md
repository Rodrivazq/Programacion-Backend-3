# 🐾 AdoptMe API

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Express](https://img.shields.io/badge/Express.js-4.x-lightgrey)
![Mocha](https://img.shields.io/badge/Tests-Mocha%20%2B%20Chai-blue)
![Swagger](https://img.shields.io/badge/Docs-Swagger-brightgreen)

API REST para la gestión de adopciones de mascotas.  
Incluye endpoints para **usuarios**, **mascotas** y **adopciones**, con documentación Swagger y tests automatizados.

---

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu_usuario/adoptme-fastapi.git
cd adoptme-fastapi

# Instalar dependencias
npm install
```

---

## ▶️ Ejecución

```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

La API estará disponible en:  
```
http://localhost:3000
```

---

## 🧪 Correr Tests

```bash
npm test
```

**Evidencia de tests pasando:**
![npm test pasando](assets/npm-test.png)

---

## 📚 Documentación API

La API cuenta con **Swagger** en:
```
http://localhost:3000/api/docs
```

---

## 📌 Endpoints principales

### Usuarios
| Método | Endpoint         | Descripción               |
|--------|------------------|---------------------------|
| POST   | `/api/users`     | Crear usuario              |
| GET    | `/api/users`     | Listar usuarios            |
| GET    | `/api/users/:id` | Obtener usuario por ID     |

### Mascotas
| Método | Endpoint         | Descripción               |
|--------|------------------|---------------------------|
| POST   | `/api/pets`      | Crear mascota              |

### Adopciones
| Método | Endpoint         | Descripción               |
|--------|------------------|---------------------------|
| POST   | `/api/adoptions` | Crear adopción             |
| GET    | `/api/adoptions` | Listar adopciones          |

---

## 📷 Evidencias de Endpoints

### Crear Usuario
![Crear usuario](assets/crear-usuario.png)

### Obtener Usuario por ID
![Obtener usuario](assets/obtener-usuario-por-id.png)

### Listar Usuarios
![Listar usuarios](assets/listar-usuarios.png)

### Crear Mascota
![Crear mascota](assets/crear-mascota.png)

### Crear Adopción
![Crear adopción](assets/crear-adopcion.png)

### Health Test Swagger
![Health Test](assets/health-test-swagger.png)

### NPM Test
![NPM Test](assets/npm-test.png)

---

## 📄 Licencia
Este proyecto está bajo la licencia MIT.
