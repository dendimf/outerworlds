import PlanetDetailPage from '@/components/PlanetDetailPage';

interface PageProps {
    params: {
        id: string;
        uuid: string;
    };
}

export default function Page({ params }: PageProps) {
    const { id, uuid } = params;
    return <PlanetDetailPage planetId={id} planetUuid={uuid} />;
}
