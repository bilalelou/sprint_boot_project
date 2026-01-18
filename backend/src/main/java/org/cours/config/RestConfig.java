package org.cours.config;

import org.cours.modele.Voiture;
import org.cours.modele.Proprietaire;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.rest.core.config.RepositoryRestConfiguration;
import org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

@Configuration
public class RestConfig implements RepositoryRestConfigurer {

    @Override
    public void configureRepositoryRestConfiguration(RepositoryRestConfiguration config, CorsRegistry cors) {
        // Expose IDs for Voiture and Proprietaire entities
        config.exposeIdsFor(Voiture.class);
        config.exposeIdsFor(Proprietaire.class);
    }
}
