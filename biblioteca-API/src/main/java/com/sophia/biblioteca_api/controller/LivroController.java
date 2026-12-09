package com.sophia.biblioteca_api.controller;


import java.util.List;
import java.util.Optional;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;

import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.sophia.biblioteca_api.entities.Livro;
import com.sophia.biblioteca_api.repository.LivroRepository;

import jakarta.transaction.Transactional;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/livro")
public class LivroController {
	@Autowired
	private JdbcTemplate jdbcTemplate;
	@Autowired
	private LivroRepository livrorepository;
	
	@GetMapping
	public List<Livro> retornarLivos(
			@RequestHeader("Authorization") String authToken,
			@RequestParam(required = false) String titulo,
			@RequestParam(required = false) String autor,
			@RequestParam(required = false) Integer ano_de_publicacao,
			@RequestParam(required = false) String editora,
			@RequestParam(required = false) String genero_literario,
			@RequestParam(required = false) String leitura
			){
		
		try {
			String token = authToken.replace("Bearer", "").trim();
			FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token);
			String uid = decodedToken.getUid();
			
			return livrorepository.buscarComFiltros(titulo, autor, ano_de_publicacao, editora, genero_literario, leitura, uid);
		} catch (FirebaseAuthException e) {
	        throw new ResponseStatusException(
	                HttpStatus.UNAUTHORIZED,
	                "Token inválido ou expirado"
	        );
	    }
		
		
	}
	
	@CrossOrigin(origins = "*")
	@GetMapping("/numeroLivros")
	public Long numeroLivros(@RequestHeader("Authorization") String authToken) {
		
		try {
			String token = authToken.replace("Bearer", "").trim();
			FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token);
			String uid = decodedToken.getUid();
			
			return livrorepository.countByUid(uid);
		} catch (FirebaseAuthException e) {
	        throw new ResponseStatusException(
	                HttpStatus.UNAUTHORIZED,
	                "Token inválido ou expirado"
	        );
	    }
		
	}
	
	
	
	@PostMapping
	public Livro cadastrarLivro(
			@RequestHeader("Authorization") String authToken, 
		    @RequestBody Livro livro
		 ) {
		
		try {
			String token = authToken.replace("Bearer", "").trim();
			FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token); 
			String uid = decodedToken.getUid(); 
			livro.setUid(uid);
			return livrorepository.save(livro);
		}catch(FirebaseAuthException e){
			throw new ResponseStatusException(
	                HttpStatus.UNAUTHORIZED,
	                "Token inválido ou expirado");
		}
		
		
		
	}
	@DeleteMapping("/{id}")
	@Transactional
	public ResponseEntity<Void> deletetarLivro( @RequestHeader("Authorization") String authToken,
			                                    @PathVariable Long id){
		
		try {
			String token = authToken.replace("Bearer", "").trim();
			FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token);
			String uid = decodedToken.getUid();
			livrorepository.deleteByIdAndUid(id, uid);
			return ResponseEntity.noContent().build();
		}catch(FirebaseAuthException e){
			throw new ResponseStatusException(
	                HttpStatus.UNAUTHORIZED,
	                "Token inválido ou expirado");
		}catch (Exception e) {
		    throw new ResponseStatusException(
		            HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao processar a eliminação"
		        );
		    }
	}
	
    @PutMapping("/{id}")
    @Transactional 
    public ResponseEntity<Livro> editarLivro(
    		                                  @RequestHeader("Authorization") String authToken,
    		                                  @RequestBody Livro livroAtualizado,
    		                                  @PathVariable Long id){
    	
    	try {
    		String token = authToken.replace("Bearer", "").trim();
			FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token);
			String uid = decodedToken.getUid();
			
			Livro LivroExistente = livrorepository.findById(id).orElseThrow(() ->
			                      new ResponseStatusException(HttpStatus.NOT_FOUND, "Livro não encontrado")
			                      );
			                      
			if(!LivroExistente.getUid().equals(uid)) {
				throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Não tens permissão para editar este livro");
			}
			
			LivroExistente.setTitulo(livroAtualizado.getTitulo());
			LivroExistente.setAutor(livroAtualizado.getAutor());
			LivroExistente.setEditora(livroAtualizado.getEditora());
			LivroExistente.setAno_de_publicacao(livroAtualizado.getAno_de_publicacao());
			LivroExistente.setGenero_literario(livroAtualizado.getGenero_literario());
			LivroExistente.setLeitura(livroAtualizado.getLeitura());
			LivroExistente.setAnalise(livroAtualizado.getAnalise());
			
			return ResponseEntity.ok(livrorepository.save(LivroExistente));
			
    	}catch(FirebaseAuthException e) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Token inválido ou expirado");
		} catch(ResponseStatusException e) {
			throw e; // Repassa os erros 404 e 403 que criámos acima
		} catch(Exception e) {
			throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao processar a edição");
		}
    	
    }
    
    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
    	jdbcTemplate.queryForObject("SELECT 1", Integer.class);
        return ResponseEntity.ok("pong");
    }
	
}
