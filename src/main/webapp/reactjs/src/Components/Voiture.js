import React, { Component } from 'react';
import { Card, Form, Button, Col, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faPlusSquare, faUndo } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import MyToast from './MyToast';

export default class Voiture extends Component {
    constructor(props) {
        super(props);
        this.state = {
            marque: '',
            modele: '',
            couleur: '',
            annee: '',
            prix: '',
            show: false
        };
        this.voitureChange = this.voitureChange.bind(this);
        this.submitVoiture = this.submitVoiture.bind(this);
    }

    submitVoiture = (event) => {
        event.preventDefault();

        const voiture = {
            marque: this.state.marque,
            modele: this.state.modele,
            couleur: this.state.couleur,
            annee: parseInt(this.state.annee),
            prix: parseInt(this.state.prix),
            immatricule: "A-0-0000" // Valeur par défaut
        };

        axios.post("http://localhost:8080/voitures", voiture)
            .then(response => {
                if (response.data != null) {
                    this.setState({ show: true });
                    setTimeout(() => this.setState({ show: false }), 3000);
                    this.setState({
                        marque: '',
                        modele: '',
                        couleur: '',
                        annee: '',
                        prix: ''
                    });
                }
            })
            .catch(error => {
                console.error("Erreur lors de l'ajout:", error);
                alert("Erreur lors de l'ajout de la voiture");
            });
    };

    voitureChange = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };

    resetVoiture = () => {
        this.setState({
            marque: '',
            modele: '',
            couleur: '',
            annee: '',
            prix: ''
        });
    };

    render() {
        const { marque, modele, couleur, annee, prix } = this.state;

        return (
            <div>
                <div style={{ display: this.state.show ? "block" : "none" }}>
                    <MyToast
                        children={{
                            show: this.state.show,
                            message: "Voiture ajoutée avec succès.",
                            type: 'success'
                        }}
                    />
                </div>

                <Card className="border border-dark bg-dark text-white">
                    <Card.Header>
                        <FontAwesomeIcon icon={faPlusSquare} /> Ajouter Voiture
                    </Card.Header>

                    <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture}>
                        <Card.Body>
                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="formGridMarque">
                                    <Form.Label>Marque</Form.Label>
                                    <Form.Control
                                        required
                                        autoComplete="off"
                                        type="text"
                                        name="marque"
                                        value={marque}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Marque Voiture"
                                    />
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridModele">
                                    <Form.Label>Modele</Form.Label>
                                    <Form.Control
                                        required
                                        autoComplete="off"
                                        type="text"
                                        name="modele"
                                        value={modele}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Modele Voiture"
                                    />
                                </Form.Group>
                            </Row>

                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="formGridCouleur">
                                    <Form.Label>Couleur</Form.Label>
                                    <Form.Control
                                        required
                                        autoComplete="off"
                                        type="text"
                                        name="couleur"
                                        value={couleur}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Couleur"
                                    />
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridAnnee">
                                    <Form.Label>Année</Form.Label>
                                    <Form.Control
                                        required
                                        autoComplete="off"
                                        type="number"
                                        name="annee"
                                        value={annee}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Année"
                                    />
                                </Form.Group>
                            </Row>

                            <Form.Group className="mb-3" controlId="formGridPrix">
                                <Form.Label>Prix</Form.Label>
                                <Form.Control
                                    required
                                    autoComplete="off"
                                    type="number"
                                    name="prix"
                                    value={prix}
                                    onChange={this.voitureChange}
                                    className="bg-dark text-white"
                                    placeholder="Entrez Prix"
                                />
                            </Form.Group>
                        </Card.Body>

                        <Card.Footer style={{ textAlign: "right" }}>
                            <Button size="sm" variant="success" type="submit">
                                <FontAwesomeIcon icon={faSave} /> Submit
                            </Button>{' '}
                            <Button size="sm" variant="info" type="reset">
                                <FontAwesomeIcon icon={faUndo} /> Reset
                            </Button>
                        </Card.Footer>
                    </Form>
                </Card>
            </div>
        );
    }
}