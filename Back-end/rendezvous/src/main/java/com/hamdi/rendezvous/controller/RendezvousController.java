package com.hamdi.rendezvous.controller;

import com.hamdi.rendezvous.entity.Rendezvous;
import com.hamdi.rendezvous.service.RendezvousService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/rdvs")
public class RendezvousController {

    private final RendezvousService service;

    public RendezvousController(RendezvousService service) {
        this.service = service;
    }

    @GetMapping
    public List<Rendezvous> getAll() {
        return service.getAllRendezvous();
    }

    @GetMapping("/{id}")
    public Rendezvous getById(@PathVariable Long id) {
        return service.getRendezvousById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Rendezvous create(@Valid @RequestBody Rendezvous rendezvous) {
        return service.saveRendezvous(rendezvous);
    }

    @PutMapping("/{id}")
    public Rendezvous update(@PathVariable Long id,
                             @Valid @RequestBody Rendezvous rendezvous) {
        return service.updateRendezvous(id, rendezvous);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.deleteRendezvous(id);
    }

    @GetMapping("/search")
    public List<Rendezvous> search(
            @RequestParam(required = false) String client,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) String statut) {
        return service.searchRendezvous(client, date, statut);
    }
}