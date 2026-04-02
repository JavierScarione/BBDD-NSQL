import time
import redis
import streamlit as st

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

st.set_page_config(page_title="Mandalorian Streaming", layout="wide")

# Estilos
fondo_url = "https://i.pinimg.com/736x/f8/45/64/f84564b53a3fffd7df8ae89addc7c301.jpg"

st.markdown(f"""
    <style>
    /* Fondo de pantalla completa */
    .stApp {{
        background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
                    url("{fondo_url}");
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
    }}

    /* Estilo de los textos para que resalten */
    h1, h3, p, b, .stMarkdown {{
        color: white !important;
        text-shadow: 2px 2px 4px #000000;
    }}

    /* Estilo de las tarjetas (columnas) */
    [data-testid="stVerticalBlock"] > [data-testid="stHorizontalBlock"] {{
        background: rgba(255, 255, 255, 0.1);
        padding: 15px;
        border-radius: 15px;
        margin-bottom: 10px;
        backdrop-filter: blur(5px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    }}

    /* Botones */
    .stButton>button {{
        width: 100%;
        border-radius: 8px;
        font-weight: bold;
        background-color: #2b2d31;
        color: white;
        border: 1px solid #4f5155;
        transition: 0.3s;
    }}
    .stButton>button:hover {{
        background-color: #404249;
        border-color: #ffffff;
    }}
    </style>
    """, unsafe_allow_html=True)

def cargar_datos_iniciales():
    """Carga la lista de capítulos en Redis si no existen."""
    if not r.exists("capitulo:1"):
        capitulos = [
            {"id": 1, "t": 1, "n": "El mandaloriano"}, {"id": 2, "t": 1, "n": "El niño"},
            {"id": 3, "t": 1, "n": "El pecado"}, {"id": 4, "t": 1, "n": "Santuario"},
            {"id": 5, "t": 1, "n": "El pistolero"}, {"id": 6, "t": 1, "n": "El prisionero"},
            {"id": 7, "t": 1, "n": "El ajuste de cuentas"}, {"id": 8, "t": 1, "n": "Redención"},
            {"id": 9, "t": 2, "n": "El mariscal"}, {"id": 10, "t": 2, "n": "La pasajera"},
            {"id": 11, "t": 2, "n": "La heredera"}, {"id": 12, "t": 2, "n": "El asedio"},
            {"id": 13, "t": 2, "n": "La Jedi"}, {"id": 14, "t": 2, "n": "La tragedia"},
            {"id": 15, "t": 2, "n": "El creyente"}, {"id": 16, "t": 2, "n": "El rescate"},
            {"id": 17, "t": 3, "n": "El apóstata"}, {"id": 18, "t": 3, "n": "Las minas de Mandalore"},
            {"id": 19, "t": 3, "n": "El converso"}, {"id": 20, "t": 3, "n": "El huérfano"},
            {"id": 21, "t": 3, "n": "El pirata"}, {"id": 22, "t": 3, "n": "Pistoleros a sueldo"},
            {"id": 23, "t": 3, "n": "Los espías"}, {"id": 24, "t": 3, "n": "El regreso"}
        ]
        for c in capitulos:
            r.hset(f"capitulo:{c['id']}", mapping={"titulo": c["n"], "temp": c["t"]})
        return True
    return False

def obtener_info_capitulo(id_cap):
    if r.exists(f"alquiler:{id_cap}"):
        t_alquiler = r.ttl(f"alquiler:{id_cap}")
        return "ALQUILADO", f"Vence en {t_alquiler // 3600}h", "error"
    if r.exists(f"reserva:{id_cap}"):
        t_reserva = r.ttl(f"reserva:{id_cap}")
        return "RESERVADO", f"Pagar en {t_reserva}s", "running"
    return "DISPONIBLE", "Disponible", "complete"

def procesar_alquiler(id_cap):
    """Punto 2: Reserva por 4 minutos."""
    r.setex(f"reserva:{id_cap}", 240, "pendiente")

def confirmar_pago(id_cap, precio):
    """Punto 3: Pago por 24 horas."""
    r.delete(f"reserva:{id_cap}")
    r.setex(f"alquiler:{id_cap}", 86400, str(precio))

# --- INTERFAZ ---
st.title("Renta de Temporadas: The Mandalorian")
cargar_datos_iniciales()

temp = st.selectbox("Temporada", [1, 2, 3])

for i in range(1, 25):
    info = r.hgetall(f"capitulo:{i}")
    if info and int(info.get('temp', 0)) == temp:
        c1, c2, c3 = st.columns([3, 2, 2])
        label_est, sub, st_tipo = obtener_info_capitulo(i)
        
        with c1:
            st.write(f"**{i}.** {info.get('titulo')}")
        with c2:
            # Aquí estaba el error, ahora usa states válidos
            st.status(f"{label_est}: {sub}", state=st_tipo)
        with c3:
            if label_est == "DISPONIBLE":
                if st.button("Alquilar", key=f"r{i}"):
                    procesar_alquiler(i)
                    st.rerun()
            elif label_est == "RESERVADO":
                if st.button("Pagar $500", key=f"p{i}"):
                    confirmar_pago(i, 500)
                    st.rerun()
            else:
                st.button("Viendo", key=f"v{i}", disabled=True)

time.sleep(5)
st.rerun()