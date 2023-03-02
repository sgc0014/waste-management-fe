pipeline {
    agent any 
    environment {
        registry="projaixdev/genio_oci"
        registryCredential='dockerhub_id'
        dockerImage=''
    }
    
    stages {
    
        stage('BuildingImage') {
      steps{
        script {
          dockerImage = docker.build registry + ":wmf-DE-$BUILD_NUMBER"


            }
	@@ -36,18 +36,18 @@ pipeline {
        stage('BuildServer'){
        steps{
            script {
                sshagent(['genio-oci-credentials']) {
            try{

                sh 'ssh -o StrictHostKeyChecking=no ubuntu@150.136.100.81 sudo docker container stop waste_mgmt_fe_container'
                sh 'ssh -o StrictHostKeyChecking=no ubuntu@150.136.100.81 sudo docker container rm waste_mgmt_fe_container'
                echo "container is working"
            }catch (Exception e) {
                echo "container is not working"
            }
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@150.136.100.81 sudo docker pull ${registry}:wmf-DE-${BUILD_NUMBER}"
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@150.136.100.81 sudo docker run --name waste_mgmt_fe_container -p 3000:3000 -d ${registry}:wmf-DE-${BUILD_NUMBER}"
                    sh "echo D-$BUILD_NUMBER > build.txt"

        }
            }
        }
    }
    
  }
}