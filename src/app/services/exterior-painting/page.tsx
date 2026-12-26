import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function ExteriorPaintingPage() {
  const data = getServicePageData('exterior-painting');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
