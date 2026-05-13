import dotenv from 'dotenv';
dotenv.config();
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testAllProfiles() {
    console.log('--- Test des tables de profils ---');
    
    // Test table Autorite
    console.log('Vérification de la table "autorite"...');
    const { data: authData, error: authError } = await supabase.from('autorite').select('*').limit(1);
    
    if (authError) {
        console.error('❌ Erreur table "autorite" :', authError.message);
    } else {
        console.log('✅ Table "autorite" accessible.');
        if (authData.length > 0) {
            console.log('Colonnes détectées dans autorite:', Object.keys(authData[0]));
        }
    }

    // Test table Citoyen
    console.log('\nVérification de la table "citoyen"...');
    const { data: citData, error: citError } = await supabase.from('citoyen').select('*').limit(1);
    
    if (citError) {
        console.error('❌ Erreur table "citoyen" :', citError.message);
    } else {
        console.log('✅ Table "citoyen" accessible.');
        if (citData.length > 0) {
            console.log('Colonnes détectées dans citoyen:', Object.keys(citData[0]));
        }
    }
}

testAllProfiles();
