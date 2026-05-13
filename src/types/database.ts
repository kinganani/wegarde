export type UrgenceNiveau = 'eleve' | 'moyen' | 'faible';
export type AlerteStatut = 'active' | 'expiree' | 'annulee';
export type AutoriteRole = 'admin' | 'moderateur' | 'agent' | 'technicien';
export type AutoriteStatut = 'actif' | 'inactif';
export type CitoyenStatut = 'actif' | 'inactif' | 'suspendu';
export type SignalementStatut = 'nouveau' | 'verifie' | 'affecte' | 'en_cours' | 'resolu' | 'rejete';
export type SignalementPriorite = 'critique' | 'elevee' | 'moyenne' | 'basse';
export type NotificationTypeDestinataire = 'citoyen' | 'autorite';
export type NotificationType = 'statut' | 'alerte' | 'confirmation' | 'rappel';
export type NotificationStatut = 'envoyee' | 'lue' | 'actionnee';
export type PreuveType = 'photo' | 'video' | 'audio';
export type VoteType = 'positif' | 'negatif' | 'neutre';
export type TachePriorite = 'critique' | 'elevee' | 'moyenne' | 'basse';
export type TacheStatut = 'en_attente' | 'en_cours' | 'termine' | 'annule';
export type RisqueNiveau = 'eleve' | 'moyen' | 'faible';

export interface AlertePreventive {
    id_alerte: number;
    titre: string;
    message: string;
    latitude_centre?: number;
    longitude_centre?: number;
    rayon_km?: number;
    type_incident?: number;
    niveau_urgence: UrgenceNiveau;
    date_debut?: string;
    date_fin?: string;
    date_creation: string;
    id_autorite_createur: number;
    statut: AlerteStatut;
}

export interface Autorite {
    id_autorite: number;
    nom_service: string;
    email: string;
    mot_de_passe: string;
    telephone?: string;
    contact_nom?: string;
    role: AutoriteRole;
    latitude?: number;
    longitude?: number;
    date_creation: string;
    statut: AutoriteStatut;
}

export interface Citoyen {
    id_citoyen: number;
    nom: string;
    email: string;
    mot_de_passe: string;
    role: string;
    latitude?: number;
    longitude?: number;
    telephone?: string;
    date_inscription: string;
    statut: CitoyenStatut;
    score_reputation: number;
}

export interface HistoriqueStatut {
    id_historique: number;
    id_signalement: number;
    ancien_statut?: SignalementStatut;
    nouveau_statut: SignalementStatut;
    id_autorite?: number;
    commentaire?: string;
    date_changement: string;
}

export interface Notification {
    id_notification: number;
    id_destinataire: number;
    type_destinataire: NotificationTypeDestinataire;
    type_notification: NotificationType;
    message: string;
    lien_action?: string;
    date_envoi: string;
    date_lecture?: string;
    statut: NotificationStatut;
}

export interface Preuve {
    id_preuve: number;
    id_signalement: number;
    type: PreuveType;
    chemin_fichier: string;
    date_creation: string;
    metadata?: string;
    verifie: boolean;
    hash_verification?: string;
}

export interface Reputation {
    id_reputation: number;
    id_signalement: number;
    id_citoyen: number;
    type_vote: VoteType;
    date_vote: string;
    commentaire?: string;
}

export interface Signalement {
    id_signalement: number;
    id_citoyen?: number;
    id_type: number;
    titre: string;
    description?: string;
    latitude: number;
    longitude: number;
    adresse?: string;
    date_heure_incident?: string;
    date_heure_signalement: string;
    statut: SignalementStatut;
    priorite?: SignalementPriorite;
    anonymat: boolean;
    score_credibilite: number;
    id_autorite_affectee?: number;
    date_derniere_maj: string;
}

export interface Tache {
    id_tache: number;
    id_signalement: number;
    id_autorite: number;
    date_assignation: string;
    date_echeance?: string;
    priorite: TachePriorite;
    instructions?: string;
    statut: TacheStatut;
    date_realisation?: string;
    commentaire_final?: string;
}

export interface TypeIncident {
    id_type: number;
    nom: string;
    description?: string;
    icone?: string;
    priorite_defaut: SignalementPriorite;
    service_responsable?: string;
    delai_traitement_attendu?: number;
}

export interface ZoneRisque {
    id_zone: number;
    type_incident: number;
    latitude_centre?: number;
    longitude_centre?: number;
    rayon_km?: number;
    niveau_risque: RisqueNiveau;
    date_calcul: string;
    donnees_historique?: string;
}
