import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RdvService from '../services/RdvService';

function AddRdv() {
  const navigate = useNavigate();
  const [rdv, setRdv] = useState({
    client: '',
    date: '',
    heure: '',
    statut: 'Planifié'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setRdv({ ...rdv, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    RdvService.create(rdv)
      .then(() => navigate('/'))
      .catch(() => setError('Erreur lors de l\'ajout du rendez-vous.'));
  };

  return (
    <div className="container">
      <h2>Ajouter un rendez-vous</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Client</label>
          <input
            type="text"
            name="client"
            value={rdv.client}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={rdv.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Heure</label>
          <input
            type="time"
            name="heure"
            value={rdv.heure}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Statut</label>
          <select name="statut" value={rdv.statut} onChange={handleChange}>
            <option value="Planifié">Planifié</option>
            <option value="Confirmé">Confirmé</option>
            <option value="Annulé">Annulé</option>
            <option value="Terminé">Terminé</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-save">Ajouter</button>
          <button type="button" onClick={() => navigate('/')} className="btn btn-cancel">Annuler</button>
        </div>
      </form>
    </div>
  );
}

export default AddRdv;
