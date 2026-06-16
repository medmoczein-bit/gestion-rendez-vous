import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RdvService from '../services/RdvService';

function RdvList() {
  const [rdvs, setRdvs] = useState([]);
  const [filters, setFilters] = useState({ client: '', date: '', statut: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRdvs = (f) => {
    setLoading(true);
    setError('');

    const params = {};
    if (f.client) params.client = f.client;
    if (f.date) params.date = f.date;
    if (f.statut) params.statut = f.statut;

    const request = Object.keys(params).length > 0
      ? RdvService.search(params)
      : RdvService.getAll();

    request
      .then((res) => setRdvs(res.data))
      .catch(() => setError('Impossible de charger les rendez-vous.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRdvs(filters);
  }, []);

  const handleChange = (e) => {
    const updated = { ...filters, [e.target.name]: e.target.value };
    setFilters(updated);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadRdvs(filters);
  };

  const handleReset = () => {
    const empty = { client: '', date: '', statut: '' };
    setFilters(empty);
    loadRdvs(empty);
  };

  const deleteRdv = (id) => {
    if (window.confirm('Supprimer ce rendez-vous ?')) {
      RdvService.delete(id)
        .then(() => loadRdvs(filters))
        .catch(() => setError('Erreur lors de la suppression.'));
    }
  };

  return (
    <div className="container">
      <h2>Liste des rendez-vous</h2>

      <form onSubmit={handleSearch} className="search-bar">
        <div className="search-fields">
          <input
            type="text"
            name="client"
            placeholder="Client..."
            value={filters.client}
            onChange={handleChange}
          />
          <input
            type="date"
            name="date"
            value={filters.date}
            onChange={handleChange}
          />
          <select name="statut" value={filters.statut} onChange={handleChange}>
            <option value="">Tous les statuts</option>
            <option value="Planifié">Planifié</option>
            <option value="Confirmé">Confirmé</option>
            <option value="Annulé">Annulé</option>
            <option value="Terminé">Terminé</option>
          </select>
          <button type="submit" className="btn btn-search">Rechercher</button>
          <button type="button" onClick={handleReset} className="btn btn-cancel">Réinitialiser</button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Chargement...</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Date</th>
              <th>Heure</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rdvs.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty">Aucun rendez-vous trouvé</td>
              </tr>
            ) : (
              rdvs.map((rdv) => (
                <tr key={rdv.id}>
                  <td>{rdv.id}</td>
                  <td>{rdv.client}</td>
                  <td>{rdv.date}</td>
                  <td>{rdv.heure}</td>
                  <td>
                    <span className={`statut statut-${rdv.statut?.toLowerCase()}`}>
                      {rdv.statut}
                    </span>
                  </td>
                  <td className="actions">
                    <Link to={`/edit/${rdv.id}`} className="btn btn-edit">Modifier</Link>
                    <button onClick={() => deleteRdv(rdv.id)} className="btn btn-delete">Supprimer</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RdvList;
