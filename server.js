
const http = require('http');
const url = require('url');
const postManager = require('./postManager');

const PORT = 3000;

function parseJsonBody(req, callback) {
    let body = '';

    req.on('data', (chunk) => {
        body += chunk.toString();
    });

    req.on('end', () => {
        try {
            const data = JSON.parse(body);
            callback(null, data);
        } catch (err) {
            callback(err);
        }
    });
}

const server = http.createServer((req, res) => {

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    if (req.method === 'GET' && pathname === '/api/posts') {

        postManager.getAllPosts((err, posts) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ error: 'Erreur serveur' }));
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(posts));
        });

    }

    else if (req.method === 'GET' && pathname.startsWith('/api/posts/')) {

        const id = pathname.split('/')[3];

        postManager.getPost(id, (err, post) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ error: 'Erreur serveur' }));
            }

            if (!post) {
                res.writeHead(404);
                return res.end(JSON.stringify({ error: 'Post non trouvé' }));
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(post));
        });

    }

    else if (req.method === 'POST' && pathname === '/api/posts') {

        parseJsonBody(req, (err, newPost) => {
            if (err) {
                res.writeHead(400);
                return res.end(JSON.stringify({ error: 'JSON invalide' }));
            }

            postManager.insertPost(newPost, (err) => {
                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({ error: 'Erreur serveur' }));
                }

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Post ajouté avec succès' }));
            });
        });

    }

    else if (req.method === 'PUT' && pathname.startsWith('/api/posts/')) {

        const id = pathname.split('/')[3];

        parseJsonBody(req, (err, updatedPost) => {
            if (err) {
                res.writeHead(400);
                return res.end(JSON.stringify({ error: 'JSON invalide' }));
            }

            postManager.updatePost(id, updatedPost, (err, result) => {
                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({ error: 'Erreur serveur' }));
                }

                if (result === false) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ error: 'Post non trouvé' }));
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Post modifié avec succès' }));
            });
        });

    }

    else if (req.method === 'DELETE' && pathname.startsWith('/api/posts/')) {

        const id = pathname.split('/')[3];

        postManager.deletePost(id, (err, result) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ error: 'Erreur serveur' }));
            }

            if (result === false) {
                res.writeHead(404);
                return res.end(JSON.stringify({ error: 'Post non trouvé' }));
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Post supprimé avec succès' }));
        });

    }

    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Route non trouvée' }));
    }
});

server.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
