package com.example.calendario.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;

@Entity
public class CicloMenstrual {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate dataInicio;
    private LocalDate dataFim;
    private Integer duracaoCiclo;
    private Integer duracaoFluxo;
    private String observacoes;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDataInicio() {
        return dataInicio;
    }

    public void setDataInicio(LocalDate dataInicio) {
        this.dataInicio = dataInicio;
    }

    public LocalDate getDataFim() {
        return dataFim;
    }

    public void setDataFim(LocalDate dataFim) {
        this.dataFim = dataFim;
    }

    public Integer getDuracaoCiclo() {
        return duracaoCiclo;
    }

    public void setDuracaoCiclo(Integer duracaoCiclo) {
        this.duracaoCiclo = duracaoCiclo;
    }

    public Integer getDuracaoFluxo() {
        return duracaoFluxo;
    }

    public void setDuracaoFluxo(Integer duracaoFluxo) {
        this.duracaoFluxo = duracaoFluxo;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public void setObservacoes(String observacoes) {
        this.observacoes = observacoes;
    }
}