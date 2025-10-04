const express = require('express');
const fs = require("fs");
const app = express();
const PORT = 3015;

//Middeware para interpretar JSON no corpo da requisição
app.use(express.json() );

app.get("./livros", (req, res)=>{
 
    try{
        const data = fs.readFileSync("./livros.json", "utf-8");

        let livros = JSON.parse(data);

        const {tituloLivro} = req.query;

         if (tituloLivro) {
            tituloLivro = tituloLivro.filter(tituloLivro=>livros.tituloLivro.toLower.Case()
             .includes(tituloLivro.toLower.Case()
            ))
        }   res.status(200).json(livros);
    }  catch (error) {
            console.error("Erro ao ler arquivo JSON:", error);
            res.status(500).json({message: "Erro interno no servidor"})};
    })
    
 const CAMINHO_ARQUIVO = "./livros.json";

if(!fs.existsSync(CAMINHO_ARQUIVO)) {
    fs.writeFileSync(CAMINHO_ARQUIVO, '[]');
}

app.post("/livros", (req, res)=> {
    try {
         const {tituloLivro, autor, anoPublicacao, quantidade} = req.body;

         if (tituloLivro == "" || tituloLivro == undefined || autor == "" ||
             autor == undefined || anoPublicacao == undefined || isNaN(anoPublicacao) ||
              quantidade == undefined || isNaN(quantidade)) {
             return res.status(400).json({message: "Campos obrigatórios não preechidos!"});
         }

         const data = fs.readFileSync(CAMINHO_ARQUIVO, "utf-8");
         let livros = JSON.parse(data);

         const novoLivro = {
            tituloLivro,
            autor,
            anoPublicacao,
            quantidade
         }

         livros.push(novoLivro);

         fs.writeFileSync(CAMINHO_ARQUIVO, JSON.stringify(livros, null, 4));

         res.status(201).json({
            message: `${tituloLivro} cadastrado com sucesso!`,
            produto: novoLivro
        });
    } catch (error) {
       console.error(`Erro ao cadastrar livro ${error}`);
       res.status(500).json({message:`Erro interno no servidor!`})
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})