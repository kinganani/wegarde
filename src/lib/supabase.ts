import { createClient } from '@supabase/supabase-js';
import {
    AlertePreventive,
    Autorite,
    Citoyen,
    HistoriqueStatut,
    Notification,
    Preuve,
    Reputation,
    Signalement,
    Tache,
    TypeIncident,
    ZoneRisque
} from '../types/database';

export type Database = {
    public: {
        Tables: {
            alerte_preventive: {
                Row: AlertePreventive;
                Insert: Partial<AlertePreventive>;
                Update: Partial<AlertePreventive>;
            };
            autorite: {
                Row: Autorite;
                Insert: Partial<Autorite>;
                Update: Partial<Autorite>;
            };
            citoyen: {
                Row: Citoyen;
                Insert: Partial<Citoyen>;
                Update: Partial<Citoyen>;
            };
            historique_statut: {
                Row: HistoriqueStatut;
                Insert: Partial<HistoriqueStatut>;
                Update: Partial<HistoriqueStatut>;
            };
            notification: {
                Row: Notification;
                Insert: Partial<Notification>;
                Update: Partial<Notification>;
            };
            preuve: {
                Row: Preuve;
                Insert: Partial<Preuve>;
                Update: Partial<Preuve>;
            };
            reputation: {
                Row: Reputation;
                Insert: Partial<Reputation>;
                Update: Partial<Reputation>;
            };
            signalement: {
                Row: Signalement;
                Insert: Partial<Signalement>;
                Update: Partial<Signalement>;
            };
            tache: {
                Row: Tache;
                Insert: Partial<Tache>;
                Update: Partial<Tache>;
            };
            type_incident: {
                Row: TypeIncident;
                Insert: Partial<TypeIncident>;
                Update: Partial<TypeIncident>;
            };
            zone_risque: {
                Row: ZoneRisque;
                Insert: Partial<ZoneRisque>;
                Update: Partial<ZoneRisque>;
            };
        };
    };
};

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase URL or Anon Key is missing. Check your .env file.');
}

export const supabase = createClient<Database>(
    supabaseUrl || '',
    supabaseAnonKey || ''
);
