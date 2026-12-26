import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function EpoxyFlooringMelbournePage() {
  const data = getServicePageData('epoxy-flooring-melbourne');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
