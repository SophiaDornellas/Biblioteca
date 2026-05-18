package com.sophia.biblioteca_api.firebaseConfig;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.springframework.context.annotation.Configuration;

import javax.annotation.PostConstruct;
import java.io.InputStream;

@Configuration
public class FirebaseConfig {

	@PostConstruct
	public void initFirebase() {
	    try {
	        InputStream serviceAccount =
	            getClass().getClassLoader()
	                .getResourceAsStream("biblioteca-8878d-firebase-adminsdk-fbsvc-0aafff419a.json");

	        if (serviceAccount == null) {
	            throw new RuntimeException("Arquivo do Firebase NÃO encontrado em resources");
	        }

	        FirebaseOptions options = FirebaseOptions.builder()
	            .setCredentials(GoogleCredentials.fromStream(serviceAccount))
	            .build();

	        if (FirebaseApp.getApps().isEmpty()) {
	            FirebaseApp.initializeApp(options);
	            System.out.println("🔥 Firebase inicializado com sucesso!");
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	        throw new RuntimeException("Erro ao inicializar Firebase");
	    }
	}

}

