module.exports = {
    apps: [
        {
            name: 'main',
            script: './main.js',
            env_local: {
                NODE_ENV: 'local'
            },
            env_dev: {
                NODE_ENV: 'dev'
            },
            env_prod: {
                NODE_ENV: 'prod'
            }
        }
    ]
};