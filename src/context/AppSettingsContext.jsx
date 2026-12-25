import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppSettingsContext = createContext(null);

const emptyGeneralSetting = {
  description: 'WeSoft is an all-in-one, cloud-based system to streamline multi-location restaurant operations.',
  email: 'info@wesoft.az',
  phone: '+994702253555',
  version: '1.0.0',
  copyright: '© 2026 VVE AZ LLC. All rights reserved.',
  maintainedby: 'VVE AZ LLC',
  address: 'H.Aliyev ave.152',
  cityname: 'Baku',
  statename: '',
  countryname: 'Azerbaijan',
  postalcode: 'AZ1073',
  softwarename: 'WeSoft',
};

export const AppSettingsProvider = ({ children }) => {
  const backendPath = import.meta.env.VITE_BACKEND_URL;
  const softwareName = 'WeSoft';
  const [logoUrl, setLogoUrl] = useState('/logo.png');
  const [generalSetting, setGeneralSetting] = useState(emptyGeneralSetting);
  const [socialMedia, setSocialMedia] = useState([]);
  const primaryColor = '#6200EA';
  const secondaryColor = '#A78BFA';

  useEffect(() => {
    if (!backendPath) return;

    const fetchLandingPageSettings = async () => {
      try {
        const response = await fetch(`${backendPath}/System/GetGeneralSetting_landingpage`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', 'x-user': 'admin' },
        });
        const data = await response.json();
        if (!response.ok || !data) return;

        const gs = data?.generalSetting || {};
        const cleanGs = { ...gs, softwarename: 'WeSoft' };
        setGeneralSetting({ ...emptyGeneralSetting, ...cleanGs });
        setSocialMedia(Array.isArray(data?.socialMedia) ? data.socialMedia : []);
      } catch {
        /* keep defaults when API fails */
      }
    };

    fetchLandingPageSettings();
  }, [backendPath]);

  const value = useMemo(
    () => ({
      softwareName,
      logoUrl,
      generalSetting,
      socialMedia,
      primaryColor,
      secondaryColor,
      setLogoUrl,
    }),
    [logoUrl, generalSetting, socialMedia],
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
};

export const useAppSettings = () => {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) throw new Error('useAppSettings must be used within AppSettingsProvider');
  return ctx;
};