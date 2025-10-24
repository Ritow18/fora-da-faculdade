import mysql.connector
import bcrypt
import jwt
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

# Configuração do banco
db = mysql.connector.connect(
    host='167.99.252.245',
    user='ESW_E2',
    password='K@3.C.0j0uxwBGUf',
    database='ESW_E2_Jornada'
)

cursor = db.cursor(dictionary=True)

app = Flask(__name__)
CORS(app)  # Permite requisições externas

JWT_SECRET = 'chave_secreta_muito_forte_aqui_12345'

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    nome = data.get('nome')
    Password = data.get('password')

    if not nome or not Password:
        return jsonify({'message': 'Nome e senha obrigatórios!'}), 400

    hashed_password = bcrypt.hashpw(Password.encode('utf-8'), bcrypt.gensalt())

    try:
        sql = "INSERT INTO Funcionarios (Nome_Completo, Senha, Status, ID_funcao) VALUES (%s, %s, 'Ativo', 1)"
        cursor.execute(sql, (nome, hashed_password))
        db.commit()
        return jsonify({'success': True, 'message': "Funcionário cadastrado com sucesso"}), 201
    except mysql.connector.Error as err:
        if err.errno == 1062:  # ER_DUP_ENTRY
            return jsonify({'message': 'Funcionário já cadastrado'}), 409
        else:
            print(err)
            return jsonify({'message': 'Erro interno ao salvar o funcionário'}), 500


@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    nome = data.get('nome')
    Password = data.get('password')

    cursor.execute(
        "SELECT ID_funcionario, Nome_Completo, Email, Senha FROM Funcionarios WHERE Nome_Completo = %s AND Status = 'Ativo'",
        (nome,)
    )

    user = cursor.fetchone()

    if not user:
        return jsonify({'success': False, 'message': 'Credenciais inválidas!'}), 401

    stored_password = user['Senha']
    if isinstance(stored_password, str):
        stored_password = stored_password.encode('utf-8')

    if bcrypt.checkpw(Password.encode('utf-8'), stored_password):
        token = jwt.encode({
            'id': user['ID_funcionario'],
            'nome': user['Nome_Completo'],
            'exp': datetime.datetime.now() + datetime.timedelta(hours=1)
        }, JWT_SECRET, algorithm='HS256')

        return jsonify({
            'success': True,
            'message': 'Login bem sucedido!',
            'token': token,
            'user': {
                'id': user['ID_funcionario'],
                'nome': user['Nome_Completo']
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Credenciais inválidas!'}), 401


if __name__ == '__main__':
    app.run(host='0.0.0.0',port=5000)
