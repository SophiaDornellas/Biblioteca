package com.sophia.biblioteca_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.sophia.biblioteca_api.entities.Livro;
import java.util.List;

public interface LivroRepository extends JpaRepository<Livro, Long>{
   List<Livro> findAllByOrderByIdDesc();
   void deleteByIdAndUid(Long id, String uid);
   
   long countByUid(String uid);
   
   @Query("SELECT l FROM Livro l WHERE l.uid = :uid AND  (:titulo IS NULL OR LOWER(l.titulo) LIKE LOWER(CONCAT('%', :titulo, '%')) ) AND (:autor IS NULL OR LOWER(l.autor) LIKE LOWER(CONCAT('%', :autor, '%'))) AND (:ano_de_publicacao IS NULL OR l.ano_de_publicacao = :ano_de_publicacao) AND (:editora IS NULL OR LOWER(l.editora)  LIKE LOWER(CONCAT('%', :editora, '%'))) AND (:genero_literario IS NULL OR LOWER(l.genero_literario) LIKE LOWER(CONCAT('%', :genero_literario, '%'))) AND (:leitura IS NULL OR LOWER(l.leitura) LIKE LOWER(:leitura))  ORDER BY l.id DESC") //JPQL
   List<Livro> buscarComFiltros(String titulo, String autor, Integer ano_de_publicacao, String editora, String genero_literario, String leitura, String uid);
}
