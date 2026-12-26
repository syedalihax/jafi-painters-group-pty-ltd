import {notFound} from 'next/navigation';
import ServicePage from '../../components/ServicePage';
import {getServicePageData} from '../../data/servicePages';

export default function HousePaintersMelbournePage() {
  const data = getServicePageData('house-painters-melbourne');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
