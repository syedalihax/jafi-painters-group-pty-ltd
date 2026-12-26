import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function InteriorPaintingPage() {
  const data = getServicePageData('interior-painting');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
