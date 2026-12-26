import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function RenovationPaintingMelbournePage() {
  const data = getServicePageData('renovation-painting-melbourne');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
