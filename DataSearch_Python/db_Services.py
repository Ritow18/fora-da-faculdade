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
@app.route('/api/add-item', methods=['POST'])
def entrada_itens():
    data = request.json
    itens = data.get('itens',[])

    try:
        sql = """
            INSERT INTO Entrada 
            (Nome_item,Quantidade,Unid_medida,Preco,Local,Setor,Grupo,SubGrupo,ID_fornecedor)
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """
        if not itens:
            return jsonify({"message":"Nenhum item inserido!"}),400
        else:
            for item in itens:
                cursor.execute(sql, (
                    item.get("Nome_item"),
                    item.get("Quantidade"),
                    item.get('Unid_medida'),
                    item.get("Preco"),
                    item.get("Local"),
                    item.get("Setor"),
                    item.get("Grupo"),
                    item.get("SubGrupo"),
                    item.get("ID_fornecedor", None)
                    ))
            
            db.commit()

            return jsonify ({"message":"itens adicionados no banco de dados"}),200

    except mysql.connector.Error as err:
        print("erro ao inserir o item",err)
        return jsonify({"message":"erro ao inserir o item","error":str(err)}),500

@app.route('/api/remove-item', methods=['PUT'])
def remover_quantidade_item():
    data = request.json

    ID_item = data.get('ID_item')
    quantidade_retirar = data.get('Quantidade')

    if not ID_item or not quantidade_retirar:
        return jsonify({'message': 'ID do item e quantidade são obrigatórios!'}), 400

    try:
        # Busca quantidade atual
        cursor.execute("SELECT Quantidade FROM Almoxarifado WHERE ID = %s", (ID_item,))
        item = cursor.fetchone()

        if not item:
            return jsonify({'message': 'Item não encontrado'}), 404

        quantidade_atual = item['Quantidade']

        if quantidade_atual < quantidade_retirar:
            return jsonify({'message': 'Quantidade insuficiente para retirada!'}), 400

        nova_quantidade = quantidade_atual - quantidade_retirar

        # Atualiza quantidade
        cursor.execute(
            "UPDATE Entrada SET Quantidade = %s WHERE ID = %s",
            (nova_quantidade, ID_item)
        )
        db.commit()

        return jsonify({'message': 'Quantidade atualizada com sucesso!', 'Nova_quantidade': nova_quantidade}), 200

    except mysql.connector.Error as err:
        print("Erro ao atualizar item:", err)
        return jsonify({'message': 'Erro ao atualizar item'}), 500

#rota para adicionar um novo fornecedor
@app.route('/api/add-supplier', methods=['POST'])
def add_supplier():
    data = request.json

    Razao_social = data.get('Razao_social')
    Nome_fantasia = data.get('Nome_fantasia')
    CNPJ = data.get('CNPJ')
    IE = data.get('IE')
    Email = data.get('Email')
    Telefone = data.get('Telefone')
    Endereco = data.get('Endereco') 
    Cidade = data.get('Cidade')
    Estado = data.get('Estado')
    CEP = data.get('CEP')
    Status = data.get('Status',1)
    Observacoes = data.get('Observacoes','')

    if not Razao_social or not CNPJ:
        return jsonify({'message': 'Razão Social e CNPJ são obrigatórios!'}), 400

    cursor.execute(
        "SELECT * FROM Fornecedores WHERE CNPJ = %s",
        (CNPJ,)
    )
    if cursor.fetchone():
        return jsonify({'message': 'Fornecedor com este CNPJ já existe!'}), 409

    try:
        sql = """
            INSERT INTO Fornecedores 
            (Razao_social, Nome_fantasia, CNPJ, IE, Email, Telefone, Endereco, Cidade, Estado, CEP, Status, Observacoes)
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """
        cursor.execute(sql, (Razao_social, Nome_fantasia, CNPJ, IE, Email, 
                             Telefone, Endereco, Cidade, Estado, CEP, Status, Observacoes))
        db.commit()

    except mysql.connector.Error as err:
        print("Erro ao adicionar fornecedor:", err)
        return jsonify({"message": "Erro ao adicionar fornecedor"}), 500

    return jsonify({"message": "Fornecedor adicionado com sucesso!"}), 200


@app.route('/api/update-supplier', methods=['PUT'])
def update_supplier():
    data = request.json

    Razao_social = data.get('Razao_social')

    if  not Razao_social:
        return jsonify({'message': 'Preencher o campo Razão Social é obrigatório!'}), 400

    try: 
        cursor.execute("SELECT * FROM Fornecedores WHERE Razao_social = %s",(Razao_social,))
        fornecedorEscolhido = cursor.fetchone()

        if not fornecedorEscolhido:
            return jsonify({"message":"fornecedor não encontrado"}), 400
        
                                #foi preenchido , não foi preenchido no JSON body
        Nome_fantasia = data.get('Nome_fantasia', fornecedorEscolhido['Nome_fantasia'])
        Email = data.get('Email', fornecedorEscolhido['Email'])
        Telefone = data.get('Telefone', fornecedorEscolhido['Telefone'])
        Endereco = data.get('Endereco', fornecedorEscolhido['Endereco'])
        Cidade = data.get('Cidade', fornecedorEscolhido['Cidade'])
        Estado = data.get('Estado', fornecedorEscolhido['Estado'])
        CEP = data.get('CEP', fornecedorEscolhido['CEP'])
        Status = data.get('Status', fornecedorEscolhido['Status'])
        Observacoes = data.get('Observacoes', fornecedorEscolhido['Observacoes'])

        sql = """
            UPDATE Fornecedores SET
                Nome_fantasia = %s, Email = %s, Telefone = %s, Endereco = %s,
                Cidade = %s, Estado = %s, CEP = %s, Status = %s, Observacoes = %s
            WHERE Razao_social = %s
        """

        cursor.execute(sql,(
            Nome_fantasia,Email,Telefone,Endereco,
            Cidade,Estado,CEP,Status,Observacoes,Razao_social   
            ))
        db.commit()

        return jsonify({"message": "Fornecedor atualizado com sucesso!"}), 200
    
    except mysql.connector.Error as err:
        print("Erro ao atualizar informações do fornecedor",err)
        return jsonify ({"message":"Erro ao atualizar informações do fornecedor"}),500

# @app.route('/api/get-nonMovItens',methods=['GET'])
# def Itens_without_mov():
#     a = 1


if __name__ == '__main__':
    app.run(host='0.0.0.0',port=5000)