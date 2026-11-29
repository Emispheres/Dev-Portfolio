import {ArrowTopRightOnSquareIcon, PlayIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, useCallback, useEffect, useRef, useState} from 'react';

import {isMobile} from '../../config';
import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioButton, PortfolioItem} from '../../data/dataDef';
import useDetectOutsideClick from '../../hooks/useDetectOutsideClick';
import {useScrollAnimation} from '../../hooks/useIntersectionObserver';
import Section from '../Layout/Section';

/* -------------------------------------------------------------------------- */
/*  Fonctions utilitaires et styles partagés                                  */
/* -------------------------------------------------------------------------- */

const BUTTON_CLASSES =
  'inline-flex items-center gap-x-2 rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

// Une image en portrait (ex : capture d'écran de mobile) est affichée en entier plutôt que recadrée
const isPortraitImage = (image: PortfolioItem['image']) =>
  typeof image === 'object' && 'width' in image && image.width / image.height < 1.2;

// Transforme la description (une ligne par point, préfixée par "- ") en liste de textes
const parseDescription = (description: string) =>
  description
    .split('\n')
    .filter(line => line.trim())
    .map(line => line.replace(/^- /, '').trim());

/* -------------------------------------------------------------------------- */
/*  Section Portfolio : titre + grille de cartes                              */
/* -------------------------------------------------------------------------- */

const Portfolio: FC = memo(() => {
  const {ref: titleRef, animationClass: titleAnim} = useScrollAnimation('fadeIn', 100);

  // La popup vidéo est gérée ici, hors des cartes (leurs animations et leur overflow la rogneraient)
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const closeVideo = useCallback(() => setPlayingVideo(null), []);

  return (
    <Section className="bg-gray-900" maxWidth="max-w-[1260px]" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <div className={titleAnim} ref={titleRef}>
          <h2 className="self-center text-3xl font-bold text-white text-center" style={{fontFamily: '"Noto SD 500", Arial, sans-serif', letterSpacing: '0.02em'}}>Portfolio</h2>
          <h2 className="self-center text-lg text-white mb-8 text-center mt-4">Ci-dessous, quelques exemples de réalisations effectuées durant mes formations :</h2>
        </div>
        {/* Grille : les projets se lisent de gauche à droite, ligne par ligne */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {portfolioItems.map((item, index) => (
            <PortfolioCard index={index} item={item} key={`${item.title}-${index}`} onPlayVideo={setPlayingVideo} />
          ))}
        </div>
      </div>
      {playingVideo && <VideoPopup onClose={closeVideo} videoUrl={playingVideo} />}
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

/* -------------------------------------------------------------------------- */
/*  Carte d'un projet : image + titre, détails au survol                      */
/* -------------------------------------------------------------------------- */

// Choisit comment le panneau de détails apparaît :
// - ordinateur : au survol de la carte
// - mobile (écran tactile) : au toucher de la carte, il se referme en touchant ailleurs
const useDetailsVisibility = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Avoid hydration styling errors by setting mobile in useEffect
    if (isMobile) {
      setIsTouchDevice(true);
    }
  }, []);

  const hide = useCallback(() => setIsRevealed(false), []);
  useDetectOutsideClick(cardRef, hide);

  const reveal = useCallback(() => {
    if (isTouchDevice) {
      setIsRevealed(true);
    }
  }, [isTouchDevice]);

  // Classes CSS du panneau : sur mobile, tant qu'il est caché il laisse passer les touchers vers la carte
  let detailsClass = 'opacity-0 group-hover:opacity-100 focus-within:opacity-100';
  if (isTouchDevice) {
    detailsClass = isRevealed ? 'opacity-100' : 'pointer-events-none opacity-0';
  }

  return {cardRef, reveal, detailsClass};
};

const PortfolioCard: FC<{item: PortfolioItem; index: number; onPlayVideo: (videoUrl: string) => void}> = memo(({item, index, onPlayVideo}) => {
  const {ref, animationClass} = useScrollAnimation('scale', (index % 2) * 100);
  const {cardRef, reveal, detailsClass} = useDetailsVisibility();
  const {title, image, stack} = item;
  const period = stack?.[0]; // le premier tag est la période, ex : "2026 | Formation"

  return (
    <div className={animationClass} ref={ref}>
      <div
        className="group relative flex flex-col overflow-hidden rounded-xl bg-gray-800 shadow-lg shadow-black/30 transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/50"
        onClick={reveal}
        ref={cardRef}>
        {/* Image au ratio fixe : le haut de la capture est conservé */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-900">
          <Image
            alt={title}
            className={classNames(
              'transition-transform duration-700 group-hover:scale-105',
              isPortraitImage(image) ? 'object-contain' : 'object-cover object-top',
            )}
            fill
            sizes="(min-width: 1260px) 600px, (min-width: 768px) 50vw, 100vw"
            src={image}
          />
        </div>

        {/* Titre et période, toujours visibles */}
        <div className="px-4 py-4 text-center">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {period && <p className="mt-1 text-xs text-gray-400">{period}</p>}
        </div>

        {/* Détails du projet, affichés par-dessus la carte */}
        <ProjectDetails className={detailsClass} item={item} onPlayVideo={onPlayVideo} />
      </div>
    </div>
  );
});

PortfolioCard.displayName = 'PortfolioCard';

/* -------------------------------------------------------------------------- */
/*  Détails d'un projet (panneau affiché par-dessus la carte)                 */
/* -------------------------------------------------------------------------- */

const ProjectDetails: FC<{item: PortfolioItem; className: string; onPlayVideo: (videoUrl: string) => void}> = memo(
  ({item, className, onPlayVideo}) => {
    const {title, stack, shortDescription, description, buttons} = item;

    return (
      <div className={classNames('absolute inset-0 flex flex-col bg-gray-900/95 p-5 transition-opacity duration-300', className)}>
        <h3 className="text-center text-xl font-bold text-white">{title}</h3>

        <TechTags stack={stack} />

        {/* Description : défile si elle est longue, les boutons restent visibles */}
        <div className="mt-3 min-h-0 flex-1 overflow-y-auto pr-2">
          {shortDescription && <p className="text-center text-xs italic text-gray-200">{shortDescription}</p>}
          <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-white sm:text-sm">
            {parseDescription(description).map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <ProjectButtons buttons={buttons} onPlayVideo={onPlayVideo} />
      </div>
    );
  },
);

ProjectDetails.displayName = 'ProjectDetails';

// Pastilles des technologies utilisées
const TechTags: FC<{stack?: string[]}> = memo(({stack}) => {
  if (!stack || stack.length === 0) {
    return null;
  }
  return (
    <div className="mt-2 flex flex-wrap justify-center gap-1.5">
      {stack.map((tech, index) => (
        <span className="rounded-full bg-blue-600/80 px-2 py-0.5 text-xs font-medium text-white" key={index}>
          {tech}
        </span>
      ))}
    </div>
  );
});

TechTags.displayName = 'TechTags';

// Boutons du projet, définis dans data.tsx (liste `buttons`) : un lien (url) ou une vidéo (videoUrl)
const ProjectButtons: FC<{buttons?: PortfolioButton[]; onPlayVideo: (videoUrl: string) => void}> = memo(({buttons, onPlayVideo}) => {
  if (!buttons || buttons.length === 0) {
    return null;
  }
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-3">
      {buttons.map(({label, url, videoUrl}) =>
        videoUrl ? (
          <button className={BUTTON_CLASSES} key={label} onClick={() => onPlayVideo(videoUrl)} type="button">
            {label}
            <PlayIcon className="h-4 w-4" />
          </button>
        ) : (
          <a className={BUTTON_CLASSES} href={url} key={label} rel="noopener noreferrer" target="_blank">
            {label}
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
          </a>
        ),
      )}
    </div>
  );
});

ProjectButtons.displayName = 'ProjectButtons';

/* -------------------------------------------------------------------------- */
/*  Popup vidéo                                                               */
/* -------------------------------------------------------------------------- */

const VideoPopup: FC<{videoUrl: string; onClose: () => void}> = memo(({videoUrl, onClose}) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
    <div
      className="relative max-h-[80vh] w-full max-w-4xl overflow-hidden rounded-lg bg-gray-900 shadow-2xl"
      onClick={e => e.stopPropagation()}>
      <button
        className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-2 text-white transition-colors hover:bg-red-700"
        onClick={onClose}
        type="button">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        </svg>
      </button>
      <video autoPlay className="h-full max-h-[80vh] w-full object-contain" controls>
        <source src={videoUrl} type="video/mp4" />
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>
    </div>
  </div>
));

VideoPopup.displayName = 'VideoPopup';
