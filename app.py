from flask import Flask, jsonify, render_template

app = Flask(__name__, static_folder=".", static_url_path="")

@app.route("/")
def index():
    # Rota principal do sistema
    # Retorna a página HTML
    return render_template("index.html")

@app.route("/api/equipamentos")
def equipamentos():
    # Rota da API que fornece os dados
    return jsonify([
        {"id": 1, "nome": "Impressora"},
        {"id": 2, "nome": "Scanner"},
        {"id": 3, "nome": "Roteador"}
    ])

if __name__ == "__main__":
    # Inicia o servidor Flask
    app.run(host="127.0.0.1", port=5050, debug=True, use_reloader=False)
