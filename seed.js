const https = require('https')
const fs = require('fs');
const { get } = require('http');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function fetchPosts(){
    https.get(API_URL, (response) => {
        let data = '';
        response.on('data', chunk => {
            data += chunk.toString();
        });
        response.on('end', () => {
            const posts = JSON.parse(data)
            savePosts(posts)
        });
    }).on('error', (err) => {
        console.log('Erreur lors de la récupération: ',err);
    });
}

function savePosts(posts){ 
    const data = JSON.stringify(posts);

    fs.writeFile('posts.json', data , (err) => {
        if(err){
            console.log(err);
        }else{
            console.log("Fichier enregistré! ");
        }
    })
}

fetchPosts()