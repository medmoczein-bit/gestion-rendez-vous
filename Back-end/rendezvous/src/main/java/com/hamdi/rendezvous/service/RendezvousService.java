package com.hamdi.rendezvous.service;

import com.hamdi.rendezvous.entity.Rendezvous;
import com.hamdi.rendezvous.exception.ResourceNotFoundException;
import com.hamdi.rendezvous.repository.RendezvousRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RendezvousService {

    private final RendezvousRepository repository;

    public RendezvousService(RendezvousRepository repository) {
        this.repository = repository;
    }

    public List<Rendezvous> getAllRendezvous() {
        return repository.findAll();
    }

    public Rendezvous getRendezvousById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Rendez-vous introuvable avec l'id : " + id));
    }

    public Rendezvous saveRendezvous(Rendezvous rendezvous) {
        return repository.save(rendezvous);
    }

    public Rendezvous updateRendezvous(Long id, Rendezvous rendezvousDetails) {
        Rendezvous existing = getRendezvousById(id);
        existing.setClient(rendezvousDetails.getClient());
        existing.setDate(rendezvousDetails.getDate());
        existing.setHeure(rendezvousDetails.getHeure());
        existing.setStatut(rendezvousDetails.getStatut());
        return repository.save(existing);
    }

    public void deleteRendezvous(Long id) {
        Rendezvous existing = getRendezvousById(id);
        repository.delete(existing);
    }

    public List<Rendezvous> searchRendezvous(String client, LocalDate date, String statut) {
        return repository.searchByFilters(client, date, statut);
    }
}
