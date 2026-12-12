import { permanentRedirect } from 'next/navigation';

export default function OrganizationsPage() {
  permanentRedirect('/about#organizations');
}
