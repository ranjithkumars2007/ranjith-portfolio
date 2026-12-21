import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/** Flick speed, in px/s, that selects a card regardless of how far it travelled. */
const SELECT_VELOCITY = -600;

/** Cards waiting in the hand sit behind the active one, so they ride smaller. */
const HAND_SCALE = 0.72;

/** Spread each card into a symmetric arc around the middle of the hand. */
function fanTransform(index, count, spacing) {
  const offset = index - (count - 1) / 2;
  const stepDeg = count > 1 ? Math.min(9, 46 / (count - 1)) : 0;
  const rotate = offset * stepDeg;

  return {
    rotate,
    x: offset * spacing,
    y: Math.abs(rotate) * 1.9,
  };
}

export function CardHandGallery({
  cards,
  activeId: controlledActiveId,
  cardWidth = 224,
  className,
  defaultActiveId,
  onSelect,
  renderRightPanel,
}) {
  const shouldReduceMotion = useReducedMotion();
  const fanRef = useRef(null);
  const draggingRef = useRef(false);
  const [fanWidth, setFanWidth] = useState(null);
  const [internalActiveId, setInternalActiveId] = useState(
    defaultActiveId ?? cards[0]?.id
  );
  const [hoveredId, setHoveredId] = useState(null);
  const [canDrag, setCanDrag] = useState(false);

  const requestedId = controlledActiveId ?? internalActiveId;
  const activeId = cards.some((card) => card.id === requestedId)
    ? requestedId
    : cards[0]?.id;
  const activeIndex = cards.findIndex((card) => card.id === activeId);
  const activeCard = cards[activeIndex];

  useEffect(() => {
    setCanDrag(!window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    const node = fanRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setFanWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const width =
    fanWidth === null ? cardWidth : Math.min(cardWidth, fanWidth * 0.55);
  const height = width * 1.4;
  const baseBottom = height * 0.09;
  const hoverLift = height * 0.34;
  const activeLift = height * 0.62;
  const selectDistance = -height * 0.5;

  const handCards = cards.filter((card) => card.id !== activeId);
  const hoveredIndex = hoveredId
    ? handCards.findIndex((card) => card.id === hoveredId)
    : -1;

  const maxOffset = (handCards.length - 1) / 2;
  const halfAvailable =
    fanWidth === null ? Number.POSITIVE_INFINITY : fanWidth / 2 - width * 0.45;
  const fanSpacing =
    maxOffset > 0
      ? Math.min(
          width * (handCards.length > 5 ? 0.43 : 0.52),
          Math.max(width * 0.23, halfAvailable / maxOffset)
        )
      : 0;

  const cardTransition = shouldReduceMotion
    ? { duration: 0.16, ease: 'easeOut' }
    : {
        damping: 30,
        mass: 0.9,
        stiffness: 340,
        type: 'spring',
      };

  const textTransition = { duration: shouldReduceMotion ? 0 : 0.32 };
  const textOffset = shouldReduceMotion ? 0 : 10;

  function clearHover(id) {
    setHoveredId((current) => (current === id ? null : current));
  }

  function selectCard(card) {
    if (card.id === activeId) return;
    clearHover(card.id);
    if (controlledActiveId === undefined) {
      setInternalActiveId(card.id);
    }
    onSelect?.(card);
  }

  return (
    <div
      className={cn(
        'flex w-full flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-10',
        className
      )}
    >
      {/* Left Side: Index Counter + Active Discipline Title */}
      <div className="w-full shrink-0 text-center lg:w-56 lg:text-right">
        {activeCard ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: textOffset }}
            key={activeCard.id}
            transition={textTransition}
          >
            <p className="font-sans text-[0.78rem] font-semibold tabular-nums tracking-[0.22em] text-[var(--accent)]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(cards.length).padStart(2, '0')}
            </p>
            <h3 className="mt-2.5 text-balance font-display type-h2 uppercase leading-[0.98] text-[var(--foreground)]">
              {activeCard.title}
            </h3>
            <p className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--muted)]">
              Tap or flick any card
            </p>
          </motion.div>
        ) : null}
      </div>

      {/* Center: Fanned Playing-Card Hand */}
      <div
        className="relative w-full min-w-0 flex-1"
        ref={fanRef}
        style={{ minHeight: height * 1.78 }}
      >
        {cards.map((card) => {
          const isActive = card.id === activeId;
          const handIndex = handCards.findIndex(
            (candidate) => candidate.id === card.id
          );

          let slot;
          let lift = { rotate: 0, scale: 1, x: 0, y: 0 };
          let zIndex;

          if (isActive) {
            slot = { rotate: 0, scale: 1, x: 0, y: -activeLift };
            zIndex = 100;
          } else {
            const fan = fanTransform(handIndex, handCards.length, fanSpacing);
            const isHovered = card.id === hoveredId;
            const neighborShift =
              hoveredIndex !== -1 && !isHovered
                ? (Math.sign(handIndex - hoveredIndex) * width * 0.14) /
                  Math.max(1, Math.abs(handIndex - hoveredIndex))
                : 0;
            const dx = neighborShift;
            const dy = isHovered ? -hoverLift - fan.y : 0;
            const rad = (-fan.rotate * Math.PI) / 180;

            slot = {
              rotate: fan.rotate,
              scale: HAND_SCALE,
              x: fan.x,
              y: fan.y,
            };
            lift = {
              rotate: isHovered ? -fan.rotate * 0.45 : 0,
              scale: isHovered ? 1.08 : 1,
              x: (dx * Math.cos(rad) - dy * Math.sin(rad)) / HAND_SCALE,
              y: (dx * Math.sin(rad) + dy * Math.cos(rad)) / HAND_SCALE,
            };
            zIndex = isHovered ? 60 : 10 + handIndex;
          }

          return (
            <motion.div
              animate={slot}
              className="absolute left-1/2"
              initial={false}
              key={card.id}
              onHoverEnd={() => clearHover(card.id)}
              onHoverStart={() => {
                if (!isActive) setHoveredId(card.id);
              }}
              style={{ bottom: baseBottom, marginLeft: -width / 2, zIndex }}
              transition={cardTransition}
            >
              <motion.div
                animate={lift}
                initial={false}
                transition={cardTransition}
              >
                <motion.button
                  aria-label={card.title}
                  aria-pressed={isActive}
                  className={cn(
                    'block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]',
                    isActive
                      ? 'cursor-default'
                      : 'cursor-grab active:cursor-grabbing'
                  )}
                  drag={canDrag && !isActive ? 'y' : false}
                  dragConstraints={{ bottom: 0, top: -height * 1.65 }}
                  dragElastic={0.12}
                  dragSnapToOrigin
                  onBlur={() => clearHover(card.id)}
                  onClick={() => {
                    if (draggingRef.current) {
                      draggingRef.current = false;
                      return;
                    }
                    selectCard(card);
                  }}
                  onDragEnd={(_event, info) => {
                    if (
                      info.offset.y < selectDistance ||
                      info.velocity.y < SELECT_VELOCITY
                    ) {
                      selectCard(card);
                    }
                  }}
                  onDragStart={() => {
                    draggingRef.current = true;
                  }}
                  onFocus={() => {
                    if (!isActive) setHoveredId(card.id);
                  }}
                  onPointerDown={() => {
                    draggingRef.current = false;
                  }}
                  type="button"
                >
                  <img
                    alt=""
                    className={cn(
                      'aspect-[5/7] select-none rounded-2xl border bg-[var(--surface)] object-cover shadow-2xl',
                      isActive
                        ? 'border-[var(--accent)] shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(255,59,29,0.2)]'
                        : 'border-[var(--line-strong)] shadow-[0_16px_38px_rgba(0,0,0,0.5)]'
                    )}
                    draggable={false}
                    src={card.src}
                    style={{ width }}
                  />
                </motion.button>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Right Side: Description & Custom Panel */}
      <div
        aria-live="polite"
        className="w-full shrink-0 lg:w-72"
      >
        {activeCard ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: textOffset }}
            key={activeCard.id}
            transition={textTransition}
          >
            {renderRightPanel ? (
              renderRightPanel(activeCard)
            ) : (
              <p className="text-pretty text-center type-body text-[var(--muted)] lg:text-left">
                {activeCard.description}
              </p>
            )}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
