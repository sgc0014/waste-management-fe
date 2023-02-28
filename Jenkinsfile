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
          dockerImage = docker.build registry + ":wmf-DE-$BUILD_NUMBER-prod"
        
        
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
                sshagent(['genio-oci-credentials-test']) {
            try{
                
                sh 'ssh -o StrictHostKeyChecking=no ubuntu@129.213.109.119 sudo docker container stop waste_mgmt_fe_container'
                sh 'ssh -o StrictHostKeyChecking=no ubuntu@129.213.109.119 sudo docker container rm waste_mgmt_fe_container'
                echo "container is working"
            }catch (Exception e) {
                echo "container is not working"
            }
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@129.213.109.119 sudo docker pull ${registry}:wmf-DE-${BUILD_NUMBER}-prod"
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@129.213.109.119 sudo docker run --name waste_mgmt_fe_container -p 3000:3000 -d ${registry}:wmf-DE-${BUILD_NUMBER}-prod"
                    sh "echo D-$BUILD_NUMBER-prod > build.txt"
                    
        }
            }
        }
    }
    
  }
}
