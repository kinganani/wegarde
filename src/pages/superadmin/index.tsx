import React, { useState } from 'react';
import SuperAdminGateway from './SuperAdminGateway';
import SuperAdminDashboard from './SuperAdminDashboard';

const SuperAdminEntry = () => {
    // If not validated, adminPass is empty. If validated, stores the working pass.
    const [adminPass, setAdminPass] = useState<string>('');

    if (!adminPass) {
        return <SuperAdminGateway onSuccess={(pass) => setAdminPass(pass)} />;
    }

    return <SuperAdminDashboard adminPass={adminPass} />;
};

export default SuperAdminEntry;
