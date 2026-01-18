import React, { Component } from 'react';
import { Card, Table, ButtonGroup, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faList, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import axios from 'axios';
import MyToast from './MyToast';

class VoitureListe extends Component {
  constructor(props) {
    super(props);
    this.state = {
      voitures: [],
      show: false
    };
  }

  componentDidMount() {
    axios.get('http://localhost:8086/api/voitures')
      .then(response => {
        this.setState({ voitures: response.data._embedded.voitures });
      })
      .catch(error => {
        console.error('Erreur lors de la récupération des voitures:', error);
      });
  }

  deleteVoiture = (voitureId) => {
    const confirmDelete = window.confirm("Êtes-vous sûr de vouloir supprimer cette voiture ?");
    
    if (confirmDelete) {
      axios.delete(`http://localhost:8086/api/voitures/${voitureId}`)
        .then(response => {
          this.setState({ show: true });
          setTimeout(() => this.setState({ show: false }), 3000);
          // Update state by filtering out the deleted car
          this.setState({
            voitures: this.state.voitures.filter(voiture => voiture.id !== voitureId)
          });
        })
        .catch(error => {
          console.error('Erreur lors de la suppression de la voiture:', error);
          alert('Erreur lors de la suppression de la voiture');
        });
    }
  };

  render() {
    const { voitures, show } = this.state;

    return (
      <>
        <MyToast show={show} type="danger">
          Voiture supprimée avec succès
        </MyToast>
        <Card bg="dark" text="white" className="mt-3">
        <Card.Header>
          <FontAwesomeIcon icon={faList} /> Liste des Voitures
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover variant="dark">
            <thead>
              <tr>
                <th>Marque</th>
                <th>Modele</th>
                <th>Couleur</th>
                <th>Immatricule</th>
                <th>Annee</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {voitures.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No Cars Available
                  </td>
                </tr>
              ) : (
                voitures.map((voiture) => (
                  <tr key={voiture.id}>
                    <td>{voiture.marque}</td>
                    <td>{voiture.modele}</td>
                    <td>{voiture.couleur}</td>
                    <td>{voiture.immatricule}</td>
                    <td>{voiture.annee}</td>
                    <td>{voiture.prix}</td>
                    <td>
                      <ButtonGroup>
                        <Button 
                          size="sm" 
                          variant="outline-primary"
                          as={Link}
                          to={`/edit/${voiture.id}`}
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline-danger"
                          onClick={() => this.deleteVoiture(voiture.id)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
      </>
    );
  }
}

export default VoitureListe;
