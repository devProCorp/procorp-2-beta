// Video «La historia de Javier» (scripts/video-restauracion).
import VideoHistoria from '@/components/video/VideoHistoria';

export default function VideoHistoriaRestauracion() {
    return (
        <VideoHistoria
            video="/videos/restauracion/historia-javier.mp4"
            poster="/videos/restauracion/historia-javier.webp"
            kicker="Historia en 85 segundos"
            titulo={<>Javier dejó de apagar fuegos. <span className="text-primary-light">Así lo hizo.</span></>}
            descripcion="Tablets que no paran de sonar, una caja que no habla con la cocina y comisiones en cada pedido. Mira cómo cambia el día a día de un restaurante con la plataforma de restauración."
            nota="Historia ilustrativa con personajes ficticios. Resultados según cada negocio."
            etiqueta="La historia de Javier"
        />
    );
}
