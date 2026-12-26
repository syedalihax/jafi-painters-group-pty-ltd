import {notFound} from 'next/navigation';
import ServicePage from '../../components/ServicePage';
import {getServicePageData} from '../../data/servicePages';

export default function ResidentialPaintingMelbournePage() {
  const data = getServicePageData('residential-painting-melbourne');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
