package com.example.calendario.controller;

import com.example.calendario.model.CicloMenstrual;
import com.example.calendario.repository.CicloMenstrualRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ciclos")
public class CicloMenstrualController {

    private final CicloMenstrualRepository repository;

    public CicloMenstrualController(CicloMenstrualRepository repository) {
        this.repository = repository;
    }

    // GET - listar todos os ciclos
    @GetMapping
    public List<CicloMenstrual> listar() {
        return repository.findAll();
    }

    // POST - cadastrar um ciclo
    @PostMapping
    public CicloMenstrual cadastrar(@RequestBody CicloMenstrual ciclo) {
        return repository.save(ciclo);
    }

    // PUT - atualizar um ciclo
    @PutMapping("/{id}")
    public CicloMenstrual atualizar(
            @PathVariable Long id,
            @RequestBody CicloMenstrual cicloAtualizado) {

        return repository.findById(id)
                .map(ciclo -> {
                    ciclo.setDataInicio(cicloAtualizado.getDataInicio());
                    ciclo.setDataFim(cicloAtualizado.getDataFim());
                    ciclo.setDuracaoCiclo(cicloAtualizado.getDuracaoCiclo());
                    ciclo.setDuracaoFluxo(cicloAtualizado.getDuracaoFluxo());
                    ciclo.setObservacoes(cicloAtualizado.getObservacoes());
                    return repository.save(ciclo);
                })
                .orElseThrow(() -> new RuntimeException("Ciclo não encontrado"));
    }

    // DELETE - excluir um ciclo
    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
