const {spawn}= require('child_process');

//codigo que inicia o node
const nodeProcess = spawn('node', ['server.js'], {stdio: 'inherit' });

//inicia o flask
const pythonProcess = spawn('python',['../DataSearch_Python/db_Services.py'], {stdio: 'inherit'});

//poder fechar os dois com um CTRL + C

process.on('SIGINT',() => {
    nodeProcess.kill();
    pythonProcess.kill();
    process.exit();
})