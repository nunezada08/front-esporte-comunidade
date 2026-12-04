import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

// Vídeos das quadras à noite (ficam em public/videos e tocam um depois do outro)
const VIDEOS = ['/videos/arena-1.mp4', '/videos/arena-2.mp4', '/videos/arena-3.mp4', '/videos/arena-4.mp4'];

// Quem pediu ao sistema para reduzir animações começa com o vídeo parado
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Vídeo de fundo que ocupa o bloco inteiro (o bloco pai precisa ser "relative")
export default function VideoFundo() {
    const videos = useRef([]);
    const [atual, setAtual] = useState(0);
    const [progresso, setProgresso] = useState(0);
    const [pausado, setPausado] = useState(reduzirMovimento);

    // O vídeo da vez sempre começa do início
    useEffect(() => {
        videos.current[atual].currentTime = 0;
    }, [atual]);

    // Toca ou pausa o vídeo da vez (se o navegador bloquear, mostra o botão de tocar)
    useEffect(() => {
        const video = videos.current[atual];
        if (pausado) video.pause();
        else video.play().catch(() => setPausado(true));
    }, [atual, pausado]);

    function irPara(indice) {
        setProgresso(0);
        setAtual(indice);
    }

    // Atualiza a barrinha e, perto do fim, já troca para o próximo (os dois se misturam no fade)
    function aoTocar(e, indice) {
        if (indice !== atual) return;
        const { currentTime, duration } = e.currentTarget;
        if (!duration) return;
        setProgresso(currentTime / duration);
        if (duration - currentTime < 1) irPara((indice + 1) % VIDEOS.length);
    }

    return (
        <>
            <div className="absolute inset-0 overflow-hidden bg-[#081A33]" aria-hidden="true">
                {VIDEOS.map((src, i) => (
                    <video
                        key={src}
                        ref={(el) => { videos.current[i] = el; }}
                        src={src}
                        muted
                        playsInline
                        preload={i === atual || i === (atual + 1) % VIDEOS.length ? 'auto' : 'metadata'}
                        onTimeUpdate={(e) => aoTocar(e, i)}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${i === atual ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
            </div>

            {/* Controles: uma barrinha por vídeo (clica para pular) e pausar/tocar */}
            <div className="absolute z-20 bottom-5 right-5 sm:bottom-8 sm:right-8 flex items-center gap-3">
                <div className="flex gap-1.5">
                    {VIDEOS.map((src, i) => (
                        <button
                            key={src}
                            type="button"
                            onClick={() => irPara(i)}
                            aria-label={`Mostrar vídeo ${i + 1} de ${VIDEOS.length}`}
                            aria-current={i === atual}
                            className="py-2 cursor-pointer group">
                            <span className="block w-7 sm:w-10 h-1 rounded-full bg-white/25 overflow-hidden group-hover:bg-white/40">
                                <span
                                    className="block h-full bg-white transition-[width] duration-300 ease-linear"
                                    style={{ width: i === atual ? `${progresso * 100}%` : i < atual ? '100%' : '0%' }}
                                />
                            </span>
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={() => setPausado(!pausado)}
                    aria-label={pausado ? 'Tocar vídeo de fundo' : 'Pausar vídeo de fundo'}
                    className="w-9 h-9 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {pausado ? <Play size={15} /> : <Pause size={15} />}
                </button>
            </div>
        </>
    );
}
