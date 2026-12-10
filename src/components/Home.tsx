import * as stylex from '@stylexjs/stylex';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid, GridSpan} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {MediaTheme} from '@astryxdesign/core/theme';
import {colorVars, spacingVars} from '@astryxdesign/core/theme/tokens.stylex';
import avifSet from '../../assets/avatar/avatar-flat-cutout.png?w=320;480;640;960&format=avif&as=srcset';
import webpSet from '../../assets/avatar/avatar-flat-cutout.png?w=320;480;640;960&format=webp&as=srcset';
import fallback from '../../assets/avatar/avatar-flat-cutout.png?w=640&format=png';
import {profiles, homePath, otherLang, cvPath, type Lang} from '../lib/content';

const NARROW = '@media (max-width: 60rem)';
const PHONE = '@media (max-width: 40rem)';
const HOVER = '@media (hover: hover)';
const LANDSCAPE = '@media (max-width: 60rem) and (min-width: 40rem) and (orientation: landscape)';
const SAFE_TOP = 'env(safe-area-inset-top, 0px)';

const s = stylex.create({
  skip: {
    position: 'absolute',
    insetInlineStart: spacingVars['--spacing-4'],
    top: {default: '-6rem', ':focus-visible': spacingVars['--spacing-4']},
    zIndex: 500,
    paddingBlock: spacingVars['--spacing-2'],
    paddingInline: spacingVars['--spacing-4'],
    backgroundColor: colorVars['--color-background-inverted'],
    color: colorVars['--color-background-body'],
  },
  navWrap: {
    position: 'absolute',
    insetInline: 0,
    top: `calc(${spacingVars['--spacing-4']} + ${SAFE_TOP})`,
    zIndex: 300,
  },
  container: {
    width: '100%',
    maxWidth: '1440px',
    marginInline: 'auto',
    paddingInline: {default: `calc(${spacingVars['--spacing-8']} * 2)`, [NARROW]: spacingVars['--spacing-6'], [PHONE]: spacingVars['--spacing-4']},
  },
  bar: {
    minHeight: {default: '4rem', [NARROW]: '3.5rem'},
    paddingInline: {default: spacingVars['--spacing-3'], [PHONE]: spacingVars['--spacing-2']},
    backgroundColor: colorVars['--color-background-body'],
  },
  wordmark: {
    textDecoration: 'none',
    color: colorVars['--color-text-primary'],
    minHeight: '2.75rem',
  },
  square: {
    width: '1.84rem',
    height: '1.84rem',
    backgroundColor: colorVars['--color-error'],
  },
  wordLine: {lineHeight: 0.92, fontFamily: 'var(--font-family-heading)'},
  navLink: {
    minHeight: '2.75rem',
    minWidth: '2.75rem',
    paddingInline: spacingVars['--spacing-3'],
    justifyContent: 'center',
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: {default: colorVars['--color-text-primary'], [HOVER]: {default: null, ':hover': colorVars['--color-error']}},
  },
  wide: {display: {default: 'inline-flex', [PHONE]: 'none'}},
  page: {backgroundColor: colorVars['--color-background-body'], color: colorVars['--color-text-primary'], overflowX: 'clip'},
  hero: {minHeight: {default: '100svh', [NARROW]: 0}},
  field: {
    flexGrow: 1,
    backgroundColor: colorVars['--color-background-blue'],
    paddingTop: `calc(${SAFE_TOP} + ${spacingVars['--spacing-4']} + 4rem + ${spacingVars['--spacing-10']})`,
  },
  stage: {
    gridTemplateColumns: {default: 'repeat(12, minmax(0, 1fr))', [NARROW]: 'minmax(0, 1fr)', [LANDSCAPE]: 'repeat(12, minmax(0, 1fr))'},
    columnGap: {default: spacingVars['--spacing-8'], [PHONE]: spacingVars['--spacing-4']},
    rowGap: {default: 0, [NARROW]: spacingVars['--spacing-6']},
    alignItems: 'end',
  },
  headSpan: {gridColumn: {default: '1 / span 7', [NARROW]: '1 / -1', [LANDSCAPE]: '1 / span 7'}, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'},
  poster: {
    fontSize: {default: 'clamp(2.75rem, 7.5vw, 7.5rem)', [NARROW]: 'clamp(2.25rem, 11.5vw, 4.5rem)', [LANDSCAPE]: 'clamp(2.25rem, 6.5vw, 4rem)'},
    lineHeight: 0.9,
    letterSpacing: '-0.045em',
    paddingBottom: {default: spacingVars['--spacing-10'], [NARROW]: 0},
    hyphens: 'manual',
  },
  avatarSpan: {
    gridColumn: {default: '8 / span 5', [NARROW]: '1 / -1', [LANDSCAPE]: '8 / span 5'},
    justifySelf: {default: 'stretch', [NARROW]: 'end'},
    width: {default: '100%', [NARROW]: 'min(78%, 26rem)', [LANDSCAPE]: '100%'},
  },
  img: {display: 'block', width: '100%', height: 'auto'},
  foot: {
    paddingBlockStart: spacingVars['--spacing-10'],
    paddingBlockEnd: `max(${spacingVars['--spacing-10']}, env(safe-area-inset-bottom, 0px))`,
  },
  lead: {flexGrow: 1, flexShrink: 1, flexBasis: '28ch', maxWidth: '46ch', fontSize: 'clamp(1.125rem, 0.35vw + 1rem, 1.375rem)', lineHeight: 1.45},
  secondary: {minHeight: '3rem', display: 'inline-flex', alignItems: 'center', textUnderlineOffset: '0.32em'},
});

export function Home({lang}: {lang: Lang}) {
  const p = profiles[lang];
  const other = otherLang(lang);
  return (
    <VStack xstyle={s.page}>
      <Link href="#main" xstyle={s.skip} color="inherit">
        {lang === 'en' ? 'Skip to content' : 'Zum Inhalt springen'}
      </Link>
      <VStack as="header" xstyle={s.navWrap}>
        <VStack xstyle={s.container}>
          <HStack as="nav" aria-label={lang === 'en' ? 'Main' : 'Hauptnavigation'} xstyle={s.bar} vAlign="center" justify="between" gap={2}>
            <Link href={homePath(lang)} label={`${p.shortName}, ${lang === 'en' ? 'home' : 'Startseite'}`} xstyle={s.wordmark} color="inherit">
              <HStack gap={3} vAlign="center">
                <VStack xstyle={s.square} aria-hidden />
                <VStack>
                  <Text weight="bold" xstyle={s.wordLine}>Saad</Text>
                  <Text weight="normal" xstyle={s.wordLine}>Inan</Text>
                </VStack>
              </HStack>
            </Link>
            <HStack gap={1} vAlign="center">
              <Link href="#work" xstyle={[s.navLink, s.wide]} color="inherit" weight="medium" size="sm">{p.nav.work}</Link>
              <Link href={cvPath(lang)} xstyle={[s.navLink, s.wide]} color="inherit" weight="medium" size="sm">{p.nav.cv}</Link>
              <Link href={homePath(other)} label={p.nav.switchLang} xstyle={s.navLink} color="inherit" weight="medium" size="sm">{p.nav.switchLangShort}</Link>
              <Button href={`mailto:${p.email}`} label={p.nav.email} variant="primary" />
            </HStack>
          </HStack>
        </VStack>
      </VStack>
      <VStack as="main" id="main">
        <VStack as="section" aria-labelledby="hero-head" xstyle={s.hero}>
          <VStack xstyle={s.field} vAlign="end">
            <MediaTheme mode="dark">
              <VStack xstyle={s.container}>
                <Grid xstyle={s.stage}>
                  <GridSpan xstyle={s.headSpan}>
                    <Heading level={1} id="hero-head" type="display-1" xstyle={s.poster}>
                      {p.hero.head}
                    </Heading>
                  </GridSpan>
                  <GridSpan xstyle={s.avatarSpan}>
                    <picture>
                      <source type="image/avif" srcSet={avifSet} sizes="(min-width: 60rem) 36vw, 80vw" />
                      <source type="image/webp" srcSet={webpSet} sizes="(min-width: 60rem) 36vw, 80vw" />
                      <img {...stylex.props(s.img)} src={fallback} alt={p.hero.avatarAlt} width={1254} height={1254} fetchPriority="high" />
                    </picture>
                  </GridSpan>
                </Grid>
              </VStack>
            </MediaTheme>
          </VStack>
          <HStack xstyle={[s.container, s.foot]} wrap="wrap" vAlign="center" justify="between" gap={6}>
            <Text as="p" xstyle={s.lead}>{p.hero.sentence}</Text>
            <HStack wrap="wrap" vAlign="center" gap={6}>
              <Button href={`mailto:${p.email}`} label={p.hero.primary} variant="primary" size="lg" />
              <Link href={cvPath(lang)} hasUnderline color="inherit" weight="medium" xstyle={s.secondary}>{p.hero.secondary}</Link>
            </HStack>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  );
}
