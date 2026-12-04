import { useEffect, useRef, useState } from 'react';

// Vídeos das quadras à noite (ficam em public/videos e tocam um depois do outro, sem parar)
const VIDEOS = ['/videos/arena-1.mp4', '/videos/arena-2.mp4', '/videos/arena-3.mp4', '/videos/arena-4.mp4'];

// Vídeo de fundo que ocupa o bloco inteiro (o bloco pai precisa ser "relative").
// Toca sozinho ao abrir a página, sem player nem botão.
export default function VideoFundo() {
    const videos = useRef([]);
    const [atual, setAtual] = useState(0);

    // Toca o vídeo da vez do início. Se o navegador interromper (aba no fundo, vídeo ainda carregando),
    // tenta de novo quando o vídeo estiver pronto, a aba voltar ou a pessoa tocar/clicar na página
    useEffect(() => {
        const video = videos.current[atual];
        video.currentTime = 0;
        const tocar = () => video.play().catch(() => {});
        const aoVoltarParaAba = () => {
            if (document.visibilityState === 'visible') tocar();
        };
        const eventos = ['pointerdown', 'keydown', 'touchend'];

        tocar();
        video.addEventListener('canplay', tocar);
        document.addEventListener('visibilitychange', aoVoltarParaAba);
        eventos.forEach((evento) => window.addEventListener(evento, tocar, { once: true }));
        return () => {
            video.removeEventListener('canplay', tocar);
            document.removeEventListener('visibilitychange', aoVoltarParaAba);
            eventos.forEach((evento) => window.removeEventListener(evento, tocar));
        };
    }, [atual]);

    // Perto do fim já troca para o próximo (os dois se misturam no fade)
    function aoTocar(e, indice) {
        if (indice !== atual) return;
        const { currentTime, duration } = e.currentTarget;
        if (duration && duration - currentTime < 1) setAtual((indice + 1) % VIDEOS.length);
    }

    return (
        <div className="absolute inset-0 overflow-hidden bg-[#081A33]" aria-hidden="true">
            {VIDEOS.map((src, i) => (
                <video
                    key={src}
                    ref={(el) => {
                        videos.current[i] = el;
                        // O React não escreve o atributo "muted" no HTML; alguns navegadores só deixam tocar sozinho com ele
                        if (el) el.defaultMuted = true;
                    }}
                    src={src}
                    muted
                    playsInline
                    autoPlay={i === 0}
                    disablePictureInPicture
                    tabIndex={-1}
                    preload={i === atual || i === (atual + 1) % VIDEOS.length ? 'auto' : 'metadata'}
                    onTimeUpdate={(e) => aoTocar(e, i)}
                    className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-1000 ease-out ${i === atual ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
        </div>
    );
}
