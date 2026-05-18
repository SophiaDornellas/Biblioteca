package com.sophia.biblioteca_api.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;

@Entity
@Table(name = "tb_livro")
public class Livro {
	
	public Livro() {
		
	}
  
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
	private Long id;
	private String titulo;
	private String autor;
	private Integer ano_de_publicacao;
	private String editora;
	private String genero_literario;
	private String leitura;
	@Column(name = "uid", length = 255)
	private String uid;
	
	@Lob
	private String analise;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getTitulo() {
		return titulo;
	}

	public void setTitulo(String titulo) {
		this.titulo = titulo;
	}

	public String getAutor() {
		return autor;
	}

	public void setAutor(String autor) {
		this.autor = autor;
	}

	public Integer getAno_de_publicacao() {
		return ano_de_publicacao;
	}

	public void setAno_de_publicacao(Integer ano_de_publicacao) {
		this.ano_de_publicacao = ano_de_publicacao;
	}

	public String getEditora() {
		return editora;
	}

	public void setEditora(String editora) {
		this.editora = editora;
	}

	public String getGenero_literario() {
		return genero_literario;
	}

	public void setGenero_literario(String genero_literario) {
		this.genero_literario = genero_literario;
	}

	public String getLeitura() {
		return leitura;
	}

	public void setLeitura(String leitura) {
		this.leitura = leitura;
	}

	public String getAnalise() {
		return analise;
	}

	public void setAnalise(String analise) {
		this.analise = analise;
	}
	public String getUid() {
		return uid;
	}

	public void setUid(String uid) {
		this.uid = uid;
	}
	
}
