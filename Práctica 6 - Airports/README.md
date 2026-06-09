# **TRABAJO PRÁCTICO 6: AEROPUERTOS**

## **Ejecución**
- *docker compose up --build*

## **Pruebas**

### Lista de aeropuertos
- *http://localhost:3000/airports*

### Buscar aeropuerto en particular
- *http://localhost:3000/airports/SACDU*
- *http://localhost:3000/airports/GKA*

### Ver ranking de popularidad
- *http://localhost:3000/airports/popular/top*

### Buscar aeropuertos por proximidad
- *http://localhost:3000/airports/nearby/search?lat=-31.794778&lng=-60.480361&radius=100*
