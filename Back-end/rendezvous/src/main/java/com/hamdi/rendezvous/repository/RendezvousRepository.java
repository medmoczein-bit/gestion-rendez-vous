package com.hamdi.rendezvous.repository;

import com.hamdi.rendezvous.entity.Rendezvous;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface RendezvousRepository
        extends JpaRepository<Rendezvous, Long> {

    List<Rendezvous> findByClientContainingIgnoreCase(String client);

    List<Rendezvous> findByDate(LocalDate date);

    List<Rendezvous> findByStatutIgnoreCase(String statut);

    @Query("SELECT r FROM Rendezvous r WHERE " +
           "(:client IS NULL OR :client = '' OR LOWER(r.client) LIKE LOWER(CONCAT('%', :client, '%'))) AND " +
           "(:date IS NULL OR r.date = :date) AND " +
           "(:statut IS NULL OR :statut = '' OR LOWER(r.statut) = LOWER(:statut))")
    List<Rendezvous> searchByFilters(@Param("client") String client,
                                     @Param("date") LocalDate date,
                                     @Param("statut") String statut);
}