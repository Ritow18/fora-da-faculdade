import mysql.connector
import bcrypt
import jwt
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

# Configuração do banco
db = mysql.connector.connect(
    host='167.99.252.245',
    user='ESW_E9',
    password='123mudar',
    database='ESW_E9'
)

cursor = db.cursor(dictionary=True)

app = Flask(__name__)
CORS(app)  # Permite requisições externas

JWT_SECRET = 'chave_secreta_muito_forte_aqui_12345'

#caminho usado para poder cadastrar novos usuários
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    nome = data.get('nome')
    Password = data.get('password')
    Email = data.get('Email')
    cpf = data.get('CPF')
    cargo = data.get('Cargo','Operario')

    if not all([nome,Password,Email,cpf,cargo]):
        return jsonify({'message': 'Nome, Senha, Email, CPF e cargo são obrigatórios!'}), 400

    hashed_password = bcrypt.hashpw(Password.encode('utf-8'), bcrypt.gensalt())

    try:
        sql = """
            INSERT INTO Usuarios (Nome_completo, CPF, Email, Senha, Cargo) 
            VALUES (%s,%s,%s,%s,%s)
            """
        cursor.execute(sql, (nome,cpf,Email,hashed_password,cargo))
        db.commit()

        return jsonify({'success': True, 'message': "Usuário cadastrado com sucesso"}), 201
    
    except mysql.connector.Error as err:    
        if err.errno == 1062:  # ER_DUP_ENTRY
            return jsonify({'message': 'Usuário já cadastrado'}), 409
        else:
            print(err)
            return jsonify({'message': 'Erro interno ao salvar o Usuário'}), 500
        
#caminho usado que autoriza ou não um login de um usuário
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    nome = data.get('nome')
    Password = data.get('password')

    cursor.execute(
        "SELECT ID_funcionario, Nome_completo, Email, Senha FROM Usuarios WHERE Nome_completo = %s AND Status = 1", #modifiquei adicionando que o status = 1 e da tabela usuarios
        (nome,)#sem a virgula o python entende como só uma variavel qualquer sem poder dar o execute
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
            'nome': user['Nome_completo'],
            'exp': datetime.datetime.now() + datetime.timedelta(hours=1)
        }, JWT_SECRET, algorithm='HS256')

        return jsonify({
            'success': True,
            'message': 'Login bem sucedido!',
            'token': token,
            'user': {
                'id': user['ID_funcionario'],
                'nome': user['Nome_completo']
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Credenciais inválidas!'}), 401

#rota para listar todos os usuários da tabela usuario
@app.route('/api/users', methods=['GET'])
def get_users():
    try:
        cursor.execute("SELECT * FROM Usuarios")
        users = cursor.fetchall()
        return jsonify(users)
    
    except mysql.connector.Error as err:
        print("erro na busca dos funcionarios",err)
        return jsonify({"message":"erro na busca dos funcionarios"}),500

@app.route('/api/users/<int:user_id>',methods=['PUT'])
def update_user(user_id):
    data = request.json
    
    nome = data.get('Nome_completo')
    Email = data.get('Email')
    Cargo = data.get('Cargo')
    Status = data.get('Status')

    try:
        sql="""
            UPDATE Usuarios 
            SET Nome_completo = %s, Email = %s, Cargo = %s, Status = %s
            WHERE ID_funcionario = %s
        """
        cursor.execute(sql,(nome,Email,Cargo,Status,user_id))
        db.commit()
        return jsonify({"message":"informações do usuário atualizado com sucesso!"}),200
    except mysql.connector.Error as err:
        print("Erro ao atualizar informações do usuário",err)
        return jsonify({"message":"Erro ao atualizar informações do usuário"}),500

# rota para adicionar itens
@app.route('/api/add-item', methods=['PUT'])
def entrada_itens():
    data = request.json

    Nome_item = data.get('Nome_item')
    Quantidade = data.get('Quantidade')
    Unid_medida = data.get('Unid_medida')
    Setor = data.get('Setor')
    Grupo = data.get('Grupo')
    SubGrupo = data.get('SubGrupo')

    try:
        sql = """
            INSERT INTO Entrada (Nome_item,Quantidade,Unid_medida,Setor,Grupo,SubGrupo)
            VALUES (%s,%s,%s,%s,%s,%s)
        """
        cursor.execute(sql, (Nome_item,Quantidade,Unid_medida,Setor,Grupo,SubGrupo))
        db.commit()

        return jsonify ({"message":"itens adicionados no banco de dados"}),200

    except mysql.connector.Error as err:
        print("erro ao inserir o item",err)
        return jsonify({"message":"erro ao inserir o item"}),500

if __name__ == '__main__':
    app.run(host='0.0.0.0',port=5000)