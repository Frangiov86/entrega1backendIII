# Adoptmeconmocking — Entrega Nº1 (Mocks). Hecha por Francisco Giovanaz.


# Estructura con agregados.

src/
├─ app.js
├─ controllers/
│ ├─ adoptions.controller.js
│ ├─ pets.controller.js
│ ├─ sessions.controller.js
│ └─ users.controller.js
├─ dao/
│ ├─ Pets.dao.js
│ ├─ Users.dao.js
│ └─ models/
│ ├─ Pet.js
│ └─ User.js
├─ dto/
│ ├─ Pet.dto.js
│ └─ User.dto.js
├─ mocks/     ← NUEVO. Contiene los js para generar la base del ambiente de prueba del mocking de Mascotas y Usuarios.
│ ├─ mascotas.mock.js
│ └─ usuarios.mock.js
├─ repository/
│ ├─ GenericRepository.js
│ ├─ PetRepository.js
│ └─ UserRepository.js
├─ routes/
│ ├─ adoption.router.js
│ ├─ mocks.router.js # ← NUEVO router base /api/mocks
│ ├─ pets.router.js
│ ├─ sessions.router.js
│ └─ users.router.js
└─ utils/
├─ index.js # ← NUEVO validaciones de usuario.
├─ logger.js # ← NUEVO winston + addLogger para ver en consola powershell eventos efectuados.
└─ uploader.js

# 1) Router mocks.router.js bajo /api/mocks

Ruta base: /api/mocks

Endpoints migrados/creados:

GET /api/mocks/mockingpets → Genera mascotas mock (no persiste). Acepta ?qty=NUM (por defecto 20).

GET /api/mocks/mockingusers → Genera 50 usuarios mock (no persiste) con formato tipo Mongo.

POST /api/mocks/generateData → Genera e inserta en base de datos users y pets según body.

# 2) Módulo de Mocking — Usuarios

Archivo: src/mocks/usuarios.mock.js

Requisitos cumplidos:

password = hash de "coder123" (usa createHash de utils/index.js).

role  {"user","admin"} aleatorio.

pets: [] (array vacío).

_id simulado como ObjectId para formato Mongo.

Campos típicos devueltos

{
"_id": "671…",
"first_name": "…",
"last_name": "…",
"email": "…",
"password": "$2b$10$…", // hash de "coder123"
"role": "user|admin",
"pets": []
}


 Endpoints de referencia
Users

GET /api/users — lista usuarios

GET /api/users/:uid — detalle

POST /api/users — crear

PUT /api/users/:uid — actualizar

DELETE /api/users/:uid — eliminar

Pets

GET /api/pets — lista mascotas

GET /api/pets/:pid — detalle

POST /api/pets — crear

PUT /api/pets/:pid — actualizar

DELETE /api/pets/:pid — eliminar

Mocks (Entrega Nº1)

GET /api/mocks/mockingpets — genera mascotas mock (no persiste)

GET /api/mocks/mockingusers — genera 50 usuarios mock (no persiste)

POST /api/mocks/generateData — genera e inserta users y pets

Se compartieron cada uno de los endpoints de la coleccion de postman para efectuar las pruebas.

Detalle del archivo .ENV

# Servidor
PORT=8080
NODE_ENV=development

# Base de datos
MONGO_URL="mongodb+srv://Admin:Whole_356@cluster0.zekbrev.mongodb.net/baseadoptme?retryWrites=true&w=majority&appName=Cluster0"


JWT_SECRET=tokenSecretJWT
JWT_EXPIRES=1h

