# 📌 Proyecto: API REST de Tareas (Node.js + Express)

Este proyecto es una **API REST simple de gestión de tareas**, creada como parte de una práctica guiada utilizando Inteligencia Artificial como asistente de desarrollo. El trabajo incluye la documentación del proceso, ejemplos reales de prompts utilizados y un registro del flujo completo del desarrollo.

---

# 📝 Descripción del Proyecto

La API permite realizar operaciones CRUD sobre una lista de tareas en memoria. Cada tarea incluye:

* `id`
* `title`
* `description`
* `completed`

### Endpoints Implementados

* **GET /tasks** → Obtener todas las tareas
* **GET /tasks/:id** → Obtener una tarea por ID
* **POST /tasks** → Crear una tarea
* **PUT /tasks/:id** → Actualizar una tarea
* **DELETE /tasks/:id** → Eliminar una tarea

La API fue probada completamente mediante un script de PowerShell que valida cada una de las operaciones.

---

# 🚀 Cómo Ejecutar el Proyecto



### 1 Instalar dependencias

```bash
npm install
```

### 2 Ejecutar la API

```bash
npm run dev
```

La API quedará activa en:

```
http://localhost:3000
```

---

# 🧪 Testing del Proyecto

Se creó un archivo **test-api.ps1** para automatizar las pruebas de todos los endpoints.

Este script ejecuta secuencialmente:

1. GET inicial
2. POST de una nueva tarea
3. GET para verificar creación
4. GET por ID
5. PUT para actualizar
6. DELETE
7. GET final para verificar que quedó vacío

El resultado demostró que la API funciona correctamente en todas sus operaciones CRUD.

---

# 🤖 Diario de Desarrollo con IA

Este es el resumen del proceso de interacción con la IA y cómo se utilizó para el desarrollo.

## 🛠️ Herramientas y Modelos Utilizados

* **Asistente usado**: ChatGPT
* **Modelo**: GPT‑5.1
* **Editor de código**: Visual Studio Code
* **Entorno**: Node.js + Express
* **Testing**: PowerShell usando Invoke‑RestMethod

---

# 📚 Proceso de Interacción con la IA

A lo largo del desarrollo, utilicé la IA para generar estructura, resolver errores, optimizar código y crear documentación.

🔍 Ejemplos de Prompts Usados
1️⃣ Prompt: "Genera la estructura base de una API REST con Node.js, Express y un router modularizado"

Por qué fue efectivo: Fue un prompt preciso que permitió a la IA generar una estructura profesional desde el inicio, siguiendo buenas prácticas como separación por módulos y uso de middlewares.

2️⃣ Prompt: "Proporcioná ejemplos de pruebas manuales para todos los endpoints usando PowerShell o herramientas de consola"

Por qué fue efectivo: La IA entregó comandos específicos y consistentes para testear cada endpoint, facilitando un flujo de validación completo sin depender de herramientas externas.

3️⃣ Prompt: "Haceme un script test-api.ps1 para probar todo el CRUD"**

Por qué fue efectivo: Generó un archivo completo que validó cada endpoint automáticamente. Fue clave para verificar que la API funcionaba correctamente.

---

## 🧠 Reflexión sobre la Utilidad de la IA

La IA fue especialmente útil en:

* Crear la estructura inicial del proyecto
* Generar el script automatizado de testing
* Documentar correctamente el proyecto con el README

### ¿Hubo alucinaciones?

Sí, aunque mínimas.

* En alguna ocasión la IA propuso opciones alternativas para testing que no se ajustaban al entorno Windows.
* Se corrigió pidiendo específicamente instrucciones para **PowerShell**, evitando confusiones.
* También se reinició el contexto en un par de prompts para evitar respuestas mezcladas con otros temas.

---

# 🎯 Conclusiones Personales

Trabajar con IA en este proyecto me permitió:

* Aprender a estructurar mejor mis prompts
* Obtener explicaciones rápidas cuando tenía dudas
* Acelerar muchísimo el desarrollo
* Documentar de manera más profesional

Aprendí la importancia de:

* Dar **contexto claro**
* Indicar el **objetivo exacto**
* Especificar el **entorno** (Windows, PowerShell, Node, etc.)

La IA no reemplaza el razonamiento, pero sí acelera el proceso y ayuda a evitar errores comunes.

---

# 📦 Estado Final

La API se encuentra funcionando correctamente.
Incluye:

* CRUD completo
* Testing automatizado en PowerShell
* README detallado
* Registro de interacción con IA

---

