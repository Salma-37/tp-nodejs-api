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

function insertPost(newPost, callback) {
    getAllPosts((err, posts) => {
        if (err) return callback(err);

        newPost.id = posts.length > 0
            ? Math.max(...posts.map(p => p.id)) + 1
            : 1;

        posts.push(newPost);
        savePosts(posts, callback);
    });
}

function updatePost(id, updatedPost, callback) {
    getAllPosts((err, posts) => {
        if (err) return callback(err);

        const index = posts.findIndex(p => p.id === parseInt(id));

        if (index === -1) {
            return callback(null, false);
        }

        posts[index] = { ...posts[index], ...updatedPost };
        savePosts(posts, callback);
    });
}

function deletePost(id, callback) {
    getAllPosts((err, posts) => {
        if (err) return callback(err);

        const filteredPosts = posts.filter(p => p.id !== parseInt(id));

        if (filteredPosts.length === posts.length) {
            return callback(null, false);
        }

        savePosts(filteredPosts, callback);
    });
}

function savePosts(posts, callback) {
    const data = JSON.stringify(posts, null, 2);

    fs.writeFile(POSTS_FILE, data, (err) => {
        if (err) return callback(err);
        callback(null, true);
    });
}

module.exports = {
    getAllPosts,
    getPost,
    insertPost,
    updatePost,
    deletePost
};