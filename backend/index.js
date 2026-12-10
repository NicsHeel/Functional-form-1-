// node .\backend\index.js

import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';

// find the file json
const usersFile = new URL("./users.json", import.meta.url);

// create server
const server = createServer((req, res) => {

    // comunication with the frontend
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Responde à verificação prévia do navegador
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // if the url has /
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/plain");
    res.end("another page text/plain");
    return
  }

  if (req.url === "/test") {
      res.writeHead(200, {
          "Content-Type": "text/plain"
      });

      res.end("Users endpoint is working!");
      return;
    }

  // if the method is post && the url has /users
  if (req.method === "POST" && req.url === "/users") {

    // recebe dados do frontend:

    // armazena os dados recebidos
    let body = "";

    // event data e vai juntando partes no body
    req.on("data", (chunk) => {
      body += chunk
    });
    // 

    // quando termina de recebe dados:

    // evento end quandos todos dados da req foram recebidos / e cria function async arrow
    req.on("end", async () => {
      try {
        // ler arquivos JSON:

        // JSON em object
        const newUser = JSON.parse(body);

        // le arquivo json
        // data = text JSON
        const data = await readFile(usersFile, "utf-8");

        // transforma data em array
        const users = JSON.parse(data);

        // da push no JSON object / add novo user
        users.push(newUser);

        // Salvando arquivo JSON
        await writeFile(
          usersFile,
          JSON.stringify(users, null, 2)
        );

        // respondendo frontEnd:

        // envia estado http 201 novo recurso criado
        // avisa que a response contem JSON
        res.writeHead(201, {
          "Content-Type": "application/json"
        });

        // fim da response & manda mensagem pro frontend
        res.end(JSON.stringify({
          message: "user saved"
        }));

      } catch (error) {

        console.error(error)

        // response content type JSON / erro interno servidor
        res.writeHead(500, {
          "Content-Type": "application/json"
        });

        // fim response & manda pro front
        res.end(JSON.stringify({
          message: "server error"
        }));
      }
    })
    return
  }
  res.writeHead(404, {
    "Content-Type": "text/plain"
  });

  res.end("Route not found");

});

// porta onde o servidor esta rodando
server.listen(3000, () => {
  console.log(`Server running`);
});