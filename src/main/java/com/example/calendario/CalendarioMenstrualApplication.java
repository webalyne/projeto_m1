package com.example.calendario;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.example.calendario")
public class CalendarioMenstrualApplication {

    public static void main(String[] args) {
        SpringApplication.run(CalendarioMenstrualApplication.class, args);
    }
}