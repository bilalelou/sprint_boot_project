package org.cours;

import org.cours.modele.Proprietaire;
import org.cours.modele.ProprietaireRepo;
import org.cours.modele.Voiture;
import org.cours.modele.VoitureRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ProfProjectApplication {
    
    private final VoitureRepo voitureRepo;
    private final ProprietaireRepo proprietaireRepo;
    
    public ProfProjectApplication(VoitureRepo voitureRepo, ProprietaireRepo proprietaireRepo) {
        this.voitureRepo = voitureRepo;
        this.proprietaireRepo = proprietaireRepo;
    }

    public static void main(String[] args) {
        SpringApplication.run(ProfProjectApplication.class, args);
    }
    
    @Bean
    CommandLineRunner initDatabase() {
        return args -> {
            // Create and save owners
            Proprietaire ali = new Proprietaire("Hassan", "Ali");
            proprietaireRepo.save(ali);
            
            Proprietaire najat = new Proprietaire("Bani", "Najat");
            proprietaireRepo.save(najat);
            
            // Create and save cars with owners
            Voiture voiture1 = new Voiture("Toyota", "Corolla", "Grise", "A-1-9090", 2018, 95000);
            voiture1.setProprietaire(ali);
            voitureRepo.save(voiture1);
            
            Voiture voiture2 = new Voiture("Ford", "Fiesta", "Rouge", "A-2-8090", 2015, 90000);
            voiture2.setProprietaire(ali);
            voitureRepo.save(voiture2);
            
            Voiture voiture3 = new Voiture("Honda", "CRV", "Bleu", "A-3-7090", 2016, 140000);
            voiture3.setProprietaire(najat);
            voitureRepo.save(voiture3);
        };
    }
}
