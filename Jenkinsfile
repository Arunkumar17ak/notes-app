pipeline {
    agent any

    stages {

        stage('Clone') {
            steps {
                git branch: 'main',
                url: 'https://github.com/Arunkumar17ak/notes-app.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t notes-app .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop notes-container || true'
                sh 'docker rm notes-container || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3000:3000 --name notes-container notes-app'
            }
        }
    }
}
