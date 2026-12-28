const fs = require('fs');
const path = require('path');

const POSTS_FILE = path.join(__dirname, 'posts.json');

function getAllPosts(){
    fs.readFile(POSTS_FILE, 'utf-8', (err, data) => {
        if(err){
            return callback(err);
        };

        const posts = JSON.parse(data);
        return callback(null, posts);
    });
}

function getPost(id, callback){
    getAllPosts((err, posts) => {
        if(err) return callback(err);
        
        const post = posts.find(p => p.id === parseInt(id));
        callback(null, post);
    });
}

function insertPost(newPost, callback){
    
}