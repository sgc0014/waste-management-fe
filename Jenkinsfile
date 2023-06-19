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
            docker.withRegistry( '', registryCredential ) {
                dockerImage = docker.build registry + ":wmf-DE-$BUILD_NUMBER"
            }
        
        
            }
      }
    }
      stage('UpdateDockerHub') {
     steps{    
         script {
            docker.withRegistry( '', registryCredential ) {
            dockerImage.push()
            }
        }
      }
    }
    
        stage('Creating Artifact'){
        steps{
            archiveArtifacts artifacts: '**', followSymlinks: false
             }
    }
    
        stage('BuildServer'){
        steps{
            script {
                sshagent(['genio-oci-credentials-Pre-QA-test']) {
            try{
                
                sh 'ssh -o StrictHostKeyChecking=no ubuntu@132.145.186.226 sudo docker container stop waste_mgmt_fe_container'
                sh 'ssh -o StrictHostKeyChecking=no ubuntu@132.145.186.226 sudo docker container rm waste_mgmt_fe_container'
                echo "container is working"
            }catch (Exception e) {
                echo "container is not working"
            }
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@132.145.186.226 sudo docker pull ${registry}:wmf-DE-${BUILD_NUMBER}"
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@132.145.186.226 sudo docker run --name waste_mgmt_fe_container -p 3000:3000 -d ${registry}:wmf-DE-${BUILD_NUMBER}"
                    sh "echo D-$BUILD_NUMBER > build.txt"
                    
        }
            }
        }
    }
    
  }
}
