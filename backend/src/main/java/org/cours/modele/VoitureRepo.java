package org.cours.modele;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

@RepositoryRestResource
@CrossOrigin(origins = "*")
public interface VoitureRepo extends CrudRepository<Voiture, Long> {
    
    List<Voiture> findByMarque(@Param("marque") String marque);
    
    List<Voiture> findByCouleur(@Param("couleur") String couleur);
    
    List<Voiture> findByAnnee(@Param("annee") int annee);
    
    List<Voiture> findByMarqueAndModele(@Param("marque") String marque, @Param("modele") String modele);
    
    List<Voiture> findByMarqueOrCouleur(@Param("marque") String marque, @Param("couleur") String couleur);
    
    List<Voiture> findByMarqueOrderByAnneeAsc(@Param("marque") String marque);
}
