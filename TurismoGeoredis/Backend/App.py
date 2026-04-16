from flask import Flask, request, jsonify
import redis
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

r = redis.Redis(host='redis', port=6379, decode_responses=True)


# AGREGAR LUGAR
@app.route('/agregar', methods=['POST'])
def agregar():
    try:
        data = request.json

        grupo = data.get('grupo')
        nombre = data.get('nombre')
        lat = data.get('lat')
        lon = data.get('lon')

        if not grupo or not nombre or not lat or not lon:
            return jsonify({"error": "Faltan datos"}), 400

        lat = float(lat)
        lon = float(lon)

        r.geoadd(grupo, (lon, lat, nombre))

        return jsonify({"mensaje": f"{nombre} agregado en {grupo}"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# BUSCAR CERCANOS
@app.route('/cercanos', methods=['GET'])
def cercanos():
    try:
        grupo = request.args.get('grupo')
        lat = request.args.get('lat')
        lon = request.args.get('lon')

        if not grupo or not lat or not lon:
            return jsonify({"error": "Faltan parámetros"}), 400

        lat = float(lat)
        lon = float(lon)

        lugares = r.georadius(grupo, lon, lat, 5, unit='km', withdist=True)

        resultado = []
        for l in lugares:
            resultado.append({
                "nombre": l[0],
                "distancia_km": float(l[1])
            })

        return jsonify(resultado)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# DISTANCIA ENTRE DOS LUGARES
@app.route('/distancia', methods=['GET'])
def distancia():
    try:
        lugar1 = request.args.get('lugar1')
        lugar2 = request.args.get('lugar2')

        grupos = ["cervecerias", "universidades", "farmacias", "emergencias", "supermercados"]

        for grupo in grupos:
            dist = r.geodist(grupo, lugar1, lugar2, unit='km')
            if dist:
                return jsonify({"distancia_km": float(dist)})

        return jsonify({"error": "No se encontraron en un mismo grupo"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500




# TEST
@app.route('/')
def home():
    return "API funcionando correctamente"


# -----------------------------
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
