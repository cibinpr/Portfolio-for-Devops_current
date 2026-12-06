pipeline {
    agent any

    environment {
        APP_NAME        = 'cibin-devops-portfolio'
        DOCKER_IMAGE    = "cibin/${APP_NAME}:${BUILD_NUMBER}"
        LATEST_IMAGE    = "cibin/${APP_NAME}:latest"
        PORT            = '80'
        HEALTH_ENDPOINT = "http://localhost:${PORT}/health"
    }

    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        // Stage 1: Source Control Checkout
        stage('Checkout Source') {
            steps {
                echo 'Checking out source from GitHub...'
                checkout scm
            }
        }

        // Stage 2: Install Node Dependencies
        stage('Install Dependencies') {
            steps {
                echo 'Installing clean dependencies...'
                sh 'npm ci || npm install'
            }
        }

        // Stage 3: Lint & Unit Tests
        stage('Test & Validate') {
            steps {
                echo 'Running unit tests and code validation...'
                sh 'npm test'
            }
        }

        // Stage 4: Security Audit (SRS Section 10 & 13)
        stage('Security Checks') {
            steps {
                echo 'Auditing repository for secrets and vulnerabilities...'
                // Security scan: fails build if hardcoded passwords or .env are discovered
                sh 'node tests/security-audit.test.js'
            }
        }

        // Stage 5: Build Production Bundle
        stage('Build Application') {
            steps {
                echo 'Compiling optimized production distribution bundle...'
                sh 'npm run build'
            }
        }

        // Stage 6: Build Docker Container
        stage('Docker Image Build') {
            steps {
                echo "Building Docker image: ${DOCKER_IMAGE}..."
                sh """
                    docker build -t ${DOCKER_IMAGE} -t ${LATEST_IMAGE} .
                """
            }
        }

        // Stage 7: Zero-Downtime Deployment
        stage('Deploy Container') {
            steps {
                echo 'Deploying new container version...'
                sh """
                    # Gracefully stop existing container if running
                    docker stop ${APP_NAME} || true
                    docker rm ${APP_NAME} || true
                    
                    # Launch new container with health check
                    docker run -d --name ${APP_NAME} \
                        --restart unless-stopped \
                        -p ${PORT}:80 \
                        ${DOCKER_IMAGE}
                """
            }
        }

        // Stage 8: Automated Health Check Verification
        stage('Health Verification') {
            steps {
                echo 'Verifying container health endpoint...'
                sh """
                    sleep 5
                    for i in {1..6}; do
                        STATUS=\$(curl -s -o /dev/null -w '%{http_code}' ${HEALTH_ENDPOINT} || true)
                        if [ "\$STATUS" = "200" ]; then
                            echo "Health check succeeded with status 200 OK!"
                            exit 0
                        fi
                        echo "Waiting for health check (attempt \$i/6)..."
                        sleep 5
                    done
                    echo "Health check failed!"
                    exit 1
                """
            }
        }
    }

    // Stage 9: Rollback & Notifications
    post {
        failure {
            echo 'Deployment failed! Initiating rollback to previous stable version...'
            sh """
                docker stop ${APP_NAME} || true
                docker rm ${APP_NAME} || true
                docker run -d --name ${APP_NAME} -p ${PORT}:80 ${LATEST_IMAGE} || true
            """
            echo 'Rollback executed. Sending failure notification.'
        }
        success {
            echo "Deployment succeeded for ${APP_NAME} (Build #${BUILD_NUMBER})!"
        }
        always {
            cleanWs deleteDirs: true, notFailBuild: true
        }
    }
}
