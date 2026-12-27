import {notFound} from 'next/navigation';
import ServicePage from '../../../components/ServicePage';
import {getServicePageData} from '../../../data/servicePages';

export default function EpoxyFlakeFlooringMelbournePage() {
  const data = getServicePageData('epoxy-flake-flooring-melbourne');
  if (!data) notFound();
  return <ServicePage data={data} />;
}
