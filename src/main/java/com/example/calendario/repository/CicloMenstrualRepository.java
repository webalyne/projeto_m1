package com.example.calendario.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.calendario.model.CicloMenstrual;

public interface CicloMenstrualRepository
        extends JpaRepository<CicloMenstrual, Long> {
}