import React, { Component } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faUndo, faEdit } from '@fortawesome/free-solid-svg-icons';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import MyToast from './MyToast';

class Voiture extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: null,
      marque: '',
      modele: '',
      couleur: '',
      immatricule: '',
      annee: '',
      prix: '',
      show: false
    };
  }

  componentDidMount() {
    const id = this.props.params?.id;
    
    if (id) {
      // Edit mode - fetch existing car data
      axios.get(`http://localhost:8086/api/voitures/${id}`)
        .then(response => {
          const voiture = response.data;
          this.setState({
            id: voiture.id,
            marque: voiture.marque,
            modele: voiture.modele,
            couleur: voiture.couleur,
            immatricule: voiture.immatricule,
            annee: voiture.annee,
            prix: voiture.prix
          });
        })
        .catch(error => {
          console.error('Erreur lors de la récupération de la voiture:', error);
          alert('Erreur lors de la récupération de la voiture');
        });
    }
  }

  submitVoiture = (event) => {
    event.preventDefault();
    
    const voiture = {
      marque: this.state.marque,
      modele: this.state.modele,
      couleur: this.state.couleur,
      immatricule: this.state.immatricule,
      annee: parseInt(this.state.annee),
      prix: parseInt(this.state.prix)
    };

    if (this.state.id) {
      // Edit mode - PUT request
      axios.put(`http://localhost:8086/api/voitures/${this.state.id}`, voiture)
        .then(response => {
          this.setState({ show: true });
          setTimeout(() => {
            this.setState({ show: false });
            this.resetVoiture();
          }, 3000);
        })
        .catch(error => {
          console.error('Erreur lors de la modification de la voiture:', error);
        });
    } else {
      // Create mode - POST request
      axios.post('http://localhost:8086/api/voitures', voiture)
        .then(response => {
          this.setState({ show: true });
          setTimeout(() => {
            this.setState({ show: false });
            this.resetVoiture();
          }, 3000);
        })
        .catch(error => {
          console.error('Erreur lors de l\'enregistrement de la voiture:', error);
        });
    }
  };

  resetVoiture = () => {
    this.setState({
      id: null,
      marque: '',
      modele: '',
      couleur: '',
      immatricule: '',
      annee: '',
      prix: '',
      show: false
    });
  };

  voitureChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  render() {
    const { marque, modele, couleur, immatricule, annee, prix, id, show } = this.state;
    const isEditMode = id !== null;

    return (
      <>
        <MyToast show={show} type="success">
          {isEditMode ? 'Voiture modifiée avec succès' : 'Voiture enregistrée avec succès'}
        </MyToast>
        <Card bg="dark" text="white" className="mt-3">
        <Card.Header>
          <FontAwesomeIcon icon={isEditMode ? faEdit : faSave} /> {isEditMode ? 'Modifier Voiture' : 'Ajouter Voiture'}
        </Card.Header>
        <Card.Body>
          <Form onSubmit={this.submitVoiture} onReset={this.resetVoiture}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formMarque">
                  <Form.Label>Marque</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="marque"
                    value={marque}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer la marque"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formModele">
                  <Form.Label>Modele</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="modele"
                    value={modele}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer le modèle"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formCouleur">
                  <Form.Label>Couleur</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="couleur"
                    value={couleur}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer la couleur"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formImmatricule">
                  <Form.Label>Immatricule</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="immatricule"
                    value={immatricule}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer l'immatricule"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formAnnee">
                  <Form.Label>Année</Form.Label>
                  <Form.Control
                    required
                    type="number"
                    name="annee"
                    value={annee}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer l'année"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formPrix">
                  <Form.Label>Prix</Form.Label>
                  <Form.Control
                    required
                    type="number"
                    name="prix"
                    value={prix}
                    onChange={this.voitureChange}
                    className="bg-dark text-white"
                    placeholder="Entrer le prix"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button variant="success" type="submit" className="me-2">
              <FontAwesomeIcon icon={faSave} /> Submit
            </Button>
            <Button variant="info" type="reset">
              <FontAwesomeIcon icon={faUndo} /> Reset
            </Button>
          </Form>
        </Card.Body>
      </Card>
      </>
    );
  }
}

// HOC to wrap class component with useParams hook
function WithRouter(Component) {
  function ComponentWithRouterProp(props) {
    let params = useParams();
    return <Component {...props} params={params} />;
  }
  return ComponentWithRouterProp;
}

export default WithRouter(Voiture);
