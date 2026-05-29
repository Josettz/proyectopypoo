# PyOOP Academy 🐍

Plataforma web educativa interactiva para aprender **Programación Orientada a Objetos con Python**, construida con Flask. Incluye un editor de código en el navegador, ejecución en sandbox seguro, tutor IA integrado y seguimiento de progreso por sesión.

---

## ✨ Características principales

| Funcionalidad | Descripción |
|---|---|
| 📚 21 bloques de contenido | 105 ejercicios que van desde POO básica hasta patrones de diseño |
| 🖊️ Editor Monaco | Editor de código en el navegador (el mismo motor que VS Code) |
| ⚡ Ejecución en sandbox | Python ejecutado de forma segura en el servidor con timeout y módulos bloqueados |
| ✅ Tests automáticos | Cada ejercicio tiene tests que validan la solución en tiempo real |
| 💡 Solución paso a paso | Revelado progresivo de la solución con explicación por paso |
| 🤖 Tutor IA (Claude) | Asistente contextualizado por ejercicio vía API de Anthropic |
| 🗺️ Mapa de aprendizaje | Visualización del camino de estudio con progreso por bloque |
| 📊 Dashboard de progreso | XP acumulado, porcentaje global y resumen por bloque |
| 🌙 Tema claro / oscuro | Preferencia guardada en sesión |
| 💻 Modo "Mis Ejercicios" | Carga en vivo archivos `.py` locales desde VS Code |

---

## 🗂️ Estructura del proyecto

```
final1/
├── run.py                      # Punto de entrada de la app
├── requirements.txt            # Dependencias Python
├── ejercicio.py                # Archivo de ejemplo para el modo "Mis Ejercicios"
│
├── content/                    # Contenido de los bloques (JSON)
│   ├── bloque_00.json          # Introducción a POO
│   ├── bloque_01.json          # Constructor __init__
│   ├── bloque_02.json          # Variables y Tipos de Datos
│   ├── bloque_03.json          # Operadores
│   ├── bloque_04.json          # Entrada y Salida
│   ├── bloque_05.json          # Condicionales
│   ├── bloque_06.json          # Bucles y Colecciones
│   ├── bloque_07.json          # Funciones
│   ├── bloque_08.json          # Listas
│   ├── bloque_09.json          # Tuplas
│   ├── bloque_10.json          # Diccionarios
│   ├── bloque_11.json          # Conjuntos (Sets)
│   ├── bloque_12.json          # Manejo de Excepciones
│   ├── bloque_13.json          # Decoradores
│   ├── bloque_14.json          # Unpacking
│   ├── bloque_15.json          # Programación Funcional
│   ├── bloque_16.json          # Archivos y JSON
│   ├── bloque_17.json          # Mixins y Herencia Múltiple
│   ├── bloque_18.json          # Abstracción y Polimorfismo
│   ├── bloque_19.json          # Relaciones UML en POO
│   └── bloque_20.json          # Patrones de Diseño
│
└── app/
    ├── __init__.py             # Factory de la app Flask (create_app)
    ├── models.py               # Modelos SQLAlchemy (SavedCode)
    ├── sandbox.py              # Ejecución segura de Python (timeout, módulos bloqueados)
    ├── content_loader.py       # Carga y caché de bloques JSON + bloques en vivo
    │
    ├── routes/
    │   ├── __init__.py
    │   ├── auth.py             # Redirige /auth/* al splash (auth simplificada)
    │   ├── main.py             # Splash, intro y mapa de aprendizaje
    │   ├── bloques.py          # Vista de bloques y ejercicios individuales
    │   ├── api.py              # API REST: ejecutar código, progreso, tutor IA
    │   └── dashboard.py        # Dashboard del estudiante
    │
    ├── templates/
    │   ├── base.html           # Layout base con navegación y tema
    │   ├── auth/
    │   │   ├── login.html
    │   │   └── register.html
    │   ├── bloques/
    │   │   ├── bloque.html     # Lista de ejercicios del bloque
    │   │   └── ejercicio.html  # Editor + sandbox + tutor IA
    │   ├── dashboard/
    │   │   └── index.html      # Progreso del estudiante
    │   └── main/
    │       ├── splash.html     # Pantalla de inicio
    │       ├── intro.html      # Terminal de bienvenida
    │       └── map.html        # Mapa visual del camino de aprendizaje
    │
    └── static/
        ├── css/
        │   └── main.css        # Estilos globales (tema claro/oscuro)
        └── js/
            ├── editor.js       # Lógica del editor Monaco + ejecución + tutor
            └── main.js         # Scripts generales del sitio
```

---

## 📦 Instalación y ejecución

### Requisitos previos

- Python 3.10 o superior
- `pip`

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/pyoop-academy.git
cd pyoop-academy/final1

# 2. Crear entorno virtual
python -m venv venv

# 3. Activar entorno virtual
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# 4. Instalar dependencias
pip install -r requirements.txt

# 5. Ejecutar la aplicación
python run.py
```

Abre **http://localhost:5000** en tu navegador.

---

## 🔑 Variables de entorno

La aplicación funciona sin configuración adicional. Para habilitar el **Tutor IA**, crea un archivo `.env` en la carpeta `final1/` con tu clave de Anthropic:

```env
ANTHROPIC_API_KEY=tu-clave-aqui
```

> Sin esta clave, el tutor muestra el mensaje "El tutor IA no está configurado" pero el resto de la plataforma funciona con normalidad.

---

## 🔌 API REST

Todos los endpoints están bajo el prefijo `/api`.

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/run` | Ejecuta código Python en el sandbox y corre los tests |
| `POST` | `/api/complete` | Marca un ejercicio como completado y actualiza el XP |
| `POST` | `/api/save-code` | Guarda el código del editor (sesión actual) |
| `GET` | `/api/progress` | Devuelve el progreso global del estudiante |
| `POST` | `/api/tutor` | Envía un mensaje al tutor IA (Claude) |
| `POST` | `/api/set-theme` | Cambia el tema visual (dark / light) |
| `POST` | `/api/set-username` | Actualiza el nombre de usuario en sesión |
| `GET` | `/api/reload-live` | Recarga el código de un bloque en vivo desde disco |

### Ejemplo: ejecutar código

```bash
curl -X POST http://localhost:5000/api/run \
  -H "Content-Type: application/json" \
  -d '{
    "code": "class Perro:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\np = Perro(\"Rex\")\nprint(p.nombre)",
    "bloque_id": 0,
    "ej_id": 0,
    "user_inputs": []
  }'
```

Respuesta:

```json
{
  "output": "Rex\n",
  "error": null,
  "passed": 1,
  "total": 1,
  "results": [
    { "description": "El objeto tiene atributo nombre", "ok": true }
  ]
}
```

---

## 🛡️ Sandbox de ejecución

El código de los estudiantes se ejecuta en un entorno restringido (`app/sandbox.py`) con las siguientes protecciones:

- **Timeout de 5 segundos** por ejecución (evita bucles infinitos)
- **Salida máxima de 4 000 caracteres** (evita floods de print)
- **Módulos bloqueados**: `os`, `sys`, `subprocess`, `socket`, `requests`, `pickle`, `multiprocessing`, entre otros
- **`open()` deshabilitado**: los archivos no son accesibles desde el sandbox
- **`input()` simulado**: el estudiante puede declarar entradas en el panel "Entradas (inputs)"

Los módulos permitidos incluyen: `math`, `json`, `re`, `random`, `datetime`, `collections`, `itertools`, `abc`, `dataclasses`, `typing`, `enum`, entre otros.

---

## 📝 Agregar contenido

Crea un nuevo archivo `content/bloque_XX.json` siguiendo este esquema:

```json
{
  "id": 21,
  "titulo": "Nombre del bloque",
  "descripcion": "Descripción breve del tema.",
  "ejercicios": [
    {
      "titulo": "Nombre del ejercicio",
      "teoria": "<p>HTML con la explicación teórica.</p>",
      "enunciado": "Descripción de lo que debe implementar el estudiante.",
      "starter": "# Código inicial\nclass MiClase:\n    pass\n",
      "pistas": [
        "Pista 1: recuerda usar self",
        "Pista 2: el método debe retornar un valor"
      ],
      "tests": [
        {
          "description": "La clase existe y se puede instanciar",
          "check": "isinstance(MiClase(), MiClase)"
        }
      ],
      "solucion_pasos": [
        {
          "titulo": "Paso 1: definir la clase",
          "codigo": "class MiClase:\n    pass",
          "explicacion": "Definimos la clase base."
        }
      ]
    }
  ]
}
```

El archivo se cargará automáticamente en el orden numérico del nombre. No es necesario reiniciar el servidor si el caché está vacío.

---

## 💻 Modo "Mis Ejercicios" (bloques en vivo)

Puedes cargar archivos `.py` locales directamente en la plataforma para practicar con tu propio código. Edita la lista `MIS_EJERCICIOS` en `app/content_loader.py`:

```python
MIS_EJERCICIOS = [
    ("Mi ejercicio 1", "ejercicio.py"),
    ("Otro ejercicio",  "ejercicio2.py"),
]
```

Cada archivo genera un bloque extra en el mapa. Al guardar el archivo en VS Code, la página se actualiza automáticamente con el nuevo contenido.

---

## 🗺️ Rutas principales

| Ruta | Descripción |
|---|---|
| `/` | Pantalla de inicio (splash) |
| `/intro` | Terminal de bienvenida animada |
| `/mapa` | Mapa visual con todos los bloques y el progreso |
| `/bloque/<id>` | Lista de ejercicios de un bloque |
| `/bloque/<id>/ejercicio/<ej_id>` | Editor de código del ejercicio |
| `/dashboard` | Progreso detallado del estudiante |

---

## 🧰 Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| [Flask 3.0](https://flask.palletsprojects.com/) | Framework web principal |
| [Flask-SQLAlchemy 3.1](https://flask-sqlalchemy.palletsprojects.com/) | ORM para SQLite |
| [SQLite](https://www.sqlite.org/) | Base de datos de sesión y código guardado |
| [Monaco Editor](https://microsoft.github.io/monaco-editor/) | Editor de código en el navegador |
| [Anthropic API](https://www.anthropic.com/) | Tutor IA (modelo Claude Haiku) |
| Python `threading` + `io` | Sandbox de ejecución segura |

---

## 📋 Dependencias

```
flask==3.0.3
flask-sqlalchemy==3.1.1
werkzeug==3.0.3
requests==2.31.0
```

---

## 🤝 Contribuir

1. Haz un fork del repositorio
2. Crea una rama para tu funcionalidad: `git checkout -b feature/nueva-funcionalidad`
3. Realiza tus cambios y haz commit: `git commit -m "feat: descripción del cambio"`
4. Sube la rama: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

Para agregar contenido educativo, lo más sencillo es crear un nuevo `bloque_XX.json` siguiendo el esquema descrito arriba.

---

## 👥 Equipo

Proyecto desarrollado en la **Universidad Estatal de Milagro (UNEMI)**.

### 👨‍🏫 Docente

| Nombre | Rol |
|---|---|
| Ing. Daniel Vera | Docente titular |

### 👨‍💻 Integrantes

| Nombre | GitHub |
|---|---|
| Jean Jiménez | [@pierrejj0](https://github.com/pierrejj0) |
| Jonathan Castro | [@Jonathan1700](https://github.com/Jonathan1700) |
| Jose Torres | [@Josettz](https://github.com/Josettz) |
| Elian Galeas | [@ElianWBG](https://github.com/ElianWBG) |
| Jhoan Cevallos | [@iJack100](https://github.com/iJack100) |

---

## 📄 Licencia

Este proyecto es de uso educativo. Consulta con el autor para otros usos.
