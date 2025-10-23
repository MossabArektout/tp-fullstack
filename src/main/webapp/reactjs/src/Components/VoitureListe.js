import React, { Component } from 'react';
import { Card, Table, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faList, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import MyToast from './MyToast';

export default class VoitureListe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            voitures: [],
            show: false
        };
    }

    componentDidMount() {
        this.fetchVoitures();
    }

    fetchVoitures = () => {
        axios.get("http://localhost:8080/voitures")
            .then(response => {
                console.log("Données reçues:", response.data);
                this.setState({ voitures: response.data });
            })
            .catch(error => {
                console.error("Erreur lors du chargement:", error);
                alert("Erreur: Impossible de charger les voitures. Vérifiez que le backend est démarré sur le port 8080.");
            });
    };

    deleteVoiture = (voitureId) => {
        axios.delete("http://localhost:8080/voitures/" + voitureId)
            .then(response => {
                this.setState({
                    show: true,
                    message: "Voiture supprimée avec succès"
                });
                setTimeout(() => this.setState({ show: false }), 3000);
                this.setState({

                    voitures: this.state.voitures.filter(voiture => voiture.id !== voitureId)
                });
            })
            .catch(error => {
                console.error("Erreur lors de la suppression:", error);
                alert("Erreur lors de la suppression de la voiture");
            });
    };

    render() {
        return (
            <div>
                <div style={{ display: this.state.show ? "block" : "none" }}>
                    <MyToast
                        children={{
                            show: this.state.show,
                            message: "Voiture supprimée avec succès.",
                            type: 'danger'
                        }}
                    />
                </div>

                <Card className="border border-dark bg-dark text-white">
                    <Card.Header>
                        <FontAwesomeIcon icon={faList} /> Liste Voitures
                    </Card.Header>
                    <Card.Body>
                        <Table bordered hover striped variant="dark">
                            <thead>
                            <tr>
                                <th>Marque</th>
                                <th>Modele</th>
                                <th>Couleur</th>
                                <th>Annee</th>
                                <th>Prix</th>
                                <th>Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {this.state.voitures.length === 0 ? (
                                <tr align="center">
                                    <td colSpan="6">Aucune Voiture n'est disponible</td>
                                </tr>
                            ) : (
                                this.state.voitures.map((voiture) => (
                                    <tr key={voiture.id}>
                                        <td>{voiture.marque}</td>
                                        <td>{voiture.modele}</td>
                                        <td>{voiture.couleur}</td>
                                        <td>{voiture.annee}</td>
                                        <td>{voiture.prix}</td>
                                        <td>
                                            <Button size="sm" variant="outline-primary">
                                                <FontAwesomeIcon icon={faEdit} />
                                            </Button>{' '}
                                            <Button
                                                size="sm"
                                                variant="outline-danger"
                                                onClick={() => this.deleteVoiture(voiture.id)}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            </div>
        );
    }
}