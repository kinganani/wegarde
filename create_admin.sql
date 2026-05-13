-- SCRIPT POUR CRÉER UN ADMINISTRATEUR DANS LA BASE DE DONNÉES WEGARDE
-- À exécuter dans l'éditeur SQL de Supabase

-- 1. Insertion dans la table métier 'autorite'
-- Cela permet à l'application de reconnaître l'utilisateur comme un administrateur/agent
INSERT INTO autorite (nom_service, email, mot_de_passe, role)
VALUES (
    'Administration Wegarde', 
    'admin@wegarde.com', 
    'managed_by_auth', 
    'autorite'
)
ON CONFLICT (email) DO UPDATE 
SET role = 'autorite';

-- NOTE : Ce script prépare uniquement les données métier.
-- Vous devez TOUJOURS créer l'utilisateur dans l'onglet 'Authentication' 
-- de Supabase avec le même email pour pouvoir vous connecter.
