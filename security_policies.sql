-- SCRIPT DE SÉCURISATION (RLS) WEGARDE
-- Ce script active la sécurité au niveau des lignes et définit les droits d'accès.

-- 1. ACTIVATION DU RLS SUR TOUTES LES TABLES
ALTER TABLE citoyen ENABLE ROW LEVEL SECURITY;
ALTER TABLE autorite ENABLE ROW LEVEL SECURITY;
ALTER TABLE type_incident ENABLE ROW LEVEL SECURITY;
ALTER TABLE signalement ENABLE ROW LEVEL SECURITY;
ALTER TABLE preuve ENABLE ROW LEVEL SECURITY;
ALTER TABLE historique_statut ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerte_preventive ENABLE ROW LEVEL SECURITY;

-- 2. POLITIQUES POUR TYPE_INCIDENT
-- Tout le monde (même non connecté) doit pouvoir voir les types d'incidents pour le formulaire de signalement.
DROP POLICY IF EXISTS "Lecture publique des types d'incidents" ON type_incident;
CREATE POLICY "Lecture publique des types d'incidents" ON type_incident FOR SELECT USING (true);

-- 3. POLITIQUES POUR CITOYEN
-- Un citoyen ne peut voir que ses propres informations.
DROP POLICY IF EXISTS "Les citoyens voient leur propre profil" ON citoyen;
CREATE POLICY "Les citoyens voient leur propre profil" ON citoyen FOR SELECT USING (auth.email() = email);

-- Le backend (Service Role) a tous les droits pour l'inscription et les mises à jour.
DROP POLICY IF EXISTS "Gestion totale par le backend sur citoyen" ON citoyen;
CREATE POLICY "Gestion totale par le backend sur citoyen" ON citoyen FOR ALL USING (true) WITH CHECK (true);

-- 4. POLITIQUES POUR AUTORITE
-- Une autorité ne peut voir que son propre profil.
DROP POLICY IF EXISTS "Les autorités voient leur propre profil" ON autorite;
CREATE POLICY "Les autorités voient leur propre profil" ON autorite FOR SELECT USING (auth.email() = email);

-- Le backend a tous les droits.
DROP POLICY IF EXISTS "Gestion totale par le backend sur autorite" ON autorite;
CREATE POLICY "Gestion totale par le backend sur autorite" ON autorite FOR ALL USING (true) WITH CHECK (true);

-- 5. POLITIQUES POUR SIGNALEMENT (Incidents)
-- Les signalements sont publics pour être vus sur la carte.
DROP POLICY IF EXISTS "Lecture publique des incidents" ON signalement;
CREATE POLICY "Lecture publique des incidents" ON signalement FOR SELECT USING (true);

-- Permettre l'insertion (le backend validera l'identité).
DROP POLICY IF EXISTS "Création d'incidents autorisée" ON signalement;
CREATE POLICY "Création d'incidents autorisée" ON signalement FOR INSERT WITH CHECK (true);

-- Le backend gère les mises à jour (changement de statut, etc.).
DROP POLICY IF EXISTS "Gestion totale par le backend sur signalement" ON signalement;
CREATE POLICY "Gestion totale par le backend sur signalement" ON signalement FOR ALL USING (true) WITH CHECK (true);

-- 6. POLITIQUES POUR ALERTE_PREVENTIVE
-- Les alertes doivent être visibles par tous.
DROP POLICY IF EXISTS "Lecture publique des alertes" ON alerte_preventive;
CREATE POLICY "Lecture publique des alertes" ON alerte_preventive FOR SELECT USING (true);

-- 7. POLITIQUES POUR PREUVE
-- Les preuves sont visibles publiquement.
DROP POLICY IF EXISTS "Lecture publique des preuves" ON preuve;
CREATE POLICY "Lecture publique des preuves" ON preuve FOR SELECT USING (true);

-- Autoriser l'ajout de preuves.
DROP POLICY IF EXISTS "Ajout de preuves autorisé" ON preuve;
CREATE POLICY "Ajout de preuves autorisé" ON preuve FOR INSERT WITH CHECK (true);
