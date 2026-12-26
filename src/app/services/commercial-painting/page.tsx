import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function CommercialPaintingPage() {
  const data = getServicePageData('commercial-painting');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
