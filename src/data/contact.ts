/**
 * Contenido de la pantalla "Contact Us".
 * Al separar los datos de la interfaz, los componentes quedan
 * reutilizables y la vista se mantiene limpia.
 */

export type InfoEntry = {
  id: string;
  icon: string;
  text: string;
  label: string;
};

export const contactInfo: InfoEntry[] = [
  {
    id: 'address',
    icon: 'place',
    text: 'Connaught Place, Delhi, 110001',
    label: 'Dirección',
  },
  {
    id: 'schedule',
    icon: 'watch-later',
    text: '08-00 to 22-00 , All days of week',
    label: 'Horario de atención',
  },
  {
    id: 'phone',
    icon: 'call',
    text: '1800-420-8400',
    label: 'Teléfono',
  },
];
