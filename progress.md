# Zury Client — Progress

## SITREP

**Date** : 2026-05-05
**Version** : MVP complet — toutes les pages livrées et navigables
**Stack** : Expo SDK 54 + RN 0.81 + RNav v7 + TypeScript strict
**Status** : ✅ **DONE**. Foundation + 32 écrans implémentés (15 ultra polish + 13 polish standard + placeholders supprimés). `npx tsc --noEmit` exit 0.

### Décisions clés
- Expo SDK 54 (managed) — confirmé par utilisateur
- 15 écrans clés ultra-polish + autres en polish standard navigable
- Onboarding avec faux login mocké (Splash → Onboarding → Login → Main)
- Images : URLs Unsplash via `src/data/images.ts` (couche d'abstraction pour swap CDN plus tard)
- Pas de backend — tout mock dans `src/data/`

### Parcours testables
1. Splash → Onboarding (3 slides) → Login → Home
2. Home → New Arrivals → Product Detail → Add to cart → Cart → Checkout → Order Tracking
3. Community → Post → Outfit Details (tags shoppables flottants) → Add full look
4. AI Stylist → Questions (4 étapes) → Result → Add to bag
5. No Think Mode → Surprise Me → Result aléatoire
6. Profile → VIP Levels → Challenges → Join Challenge → Challenge Details
7. Product Detail → Style Wall → Outfit Details
8. Group Buy → Community Drop
9. Profile → Settings → Reset onboarding (revoir le flow)

---

## Tâches

### Foundation (terminé)
- [x] Init git + package.json + Expo SDK 54
- [x] tsconfig strict + babel + index/App
- [x] Theme system (colors, typography, spacing, radius, shadows)
- [x] Types domain (product, user, post, challenge, order, outfit, notification, stylist)
- [x] Mock data (13 products, 6 users, 5 posts, 6 outfits, 3 challenges, 2 orders, 6 notifications, etc.)
- [x] Images abstraction (Unsplash)
- [x] Context providers (Cart, Favorites, Auth)
- [x] Navigation skeleton (RootStack + MainTabs + OnboardingStack typés)
- [x] 22 composants réutilisables (header, tab bar, cards, buttons, selectors, accordion, etc.)
- [x] Stubs navigables pour 32 écrans
- [x] CLAUDE.md augmenté
- [x] TypeScript clean (npx tsc passes)

### Ultra-polish screens (terminé)
- [x] Splash + Onboarding + Login (fade, swipe pager, social buttons)
- [x] Home (7 sections fashion premium)
- [x] Shop Categories + New Arrivals (grille asymétrique + 2 cols filtrable)
- [x] Product Detail + Size Fit (carousel, stars, AI fit, accordéons)
- [x] Cart + Checkout + Order Tracking (sticky CTAs, Apple Pay style, stepper)
- [x] Community Feed + Challenges + Challenge Details (Instagram-like + sticky CTA)
- [x] AI Stylist Questions + Result + No Think Mode + Root (wizard 4 étapes, gold wand)
- [x] Profile + VIP Levels + Notifications (avatar, gradient gold, kind-based icons)
- [x] Style Wall + Shop By People + Outfit Details (masonry, FloatingProductTag)
- [x] Search + Favorites + Group Buy + Community Drop (autofocus, tabs, gradients)
- [x] Addresses + Payment Methods + Settings + Help Support (cards, switches, FAQ)

### Polish final (terminé)
- [x] Re-run `npx tsc --noEmit` — ZERO error sur l'ensemble du projet
- [x] Sanity check navigation (32 fichiers screens présents, tous nav routes mappées dans RootNavigator)
- [x] Premier commit git

---

## Remarques

### Choix d'architecture
- **Pas d'alias Babel** : on utilise des imports relatifs pour éviter une couche de config Metro/Babel et garder la build Expo simple. Si plus tard on veut des alias, ajouter `babel-plugin-module-resolver` + sync `tsconfig`.
- **Custom BottomTabBar** plutôt que default : permet l'indicateur rouge sous l'icône active et un design plus minimal.
- **AuthContext gère 4 états** : LOADING (storage check) / ONBOARDING (jamais ouvert l'app) / UNAUTHENTICATED (onboarding fait, pas loggé) / AUTHENTICATED. Le RootNavigator switch entre OnboardingStack et MainTabs.
- **Cart count par produit + size + color** : `itemKey()` dans CartContext évite les doublons.
- **Tous les screens prennent un fallback safe** : si `productById(...)` retourne undefined, on affiche EmptyState avec retour. Pas de crash.

### Choix UI
- Le rouge est **strictement réservé** aux 5 cas mentionnés dans CLAUDE.md (CTA principal, nav active, likes, alerts, badges limited). Ne jamais l'utiliser pour décorer.
- Les cartes "premium" (VIP, drops, group buy) utilisent un gradient noir → noir secondaire (jamais full black plat) pour la profondeur.
- Letter-spacing élevé partout (sectionTitle = 1.6, logo = 6) — c'est ce qui donne le côté luxe.
- `MainTabs.StylistTab` pointe sur `AIStylistRootScreen` (un hub) plutôt que directement sur Questions, pour permettre à l'utilisateur de choisir entre Stylist guidé et No Think Mode.
- Le mode "No Think" navigate via `surpriseMe` qui pick un random `stylistResults`. C'est un détail UX : le résultat est cohérent, pas vide.

### Pièges connus
- React 19 + RN 0.81 = strict types sur enfants. Si erreur "type 'Element' is not assignable", vérifier les `ReactNode` vs `JSX.Element`.
- `react-native-reanimated/plugin` doit rester en **dernier** dans `babel.config.js`.
- Sur Expo SDK 54, `expo-status-bar` est sur ~3.0.0, pas ~2.x. `expo-splash-screen` doit être omis du package.json (Expo 54 le bundle automatiquement via deps; la version `31.x` pinned cassait).
- `gap` en flexbox marche en RN 0.81+ — OK partout.
- Les images Unsplash distantes peuvent être lentes au premier load. Pour la prod, prévoir un CDN dédié + `expo-image` cache.

### Pour mon futur moi
- Quand tu dispatches un écran à un sous-agent, donne-lui :
  1. Le brief visuel exact (extrait du prompt utilisateur)
  2. La liste des composants existants à réutiliser (cf CLAUDE.md)
  3. Les imports `data/` à utiliser (pas de mock interne)
  4. Le path exact à overwrite (`src/screens/X/Y.tsx`)
  5. La nav à appeler depuis ce screen
  6. Demande explicite de runner `tsc --noEmit` à la fin et de corriger
- Lance `npx tsc --noEmit` après chaque batch de sous-agents pour catcher les régressions tôt.
- Si un sub-agent casse le typage : check si c'est lié à un type manquant dans `src/types/` plutôt que de patcher dans le screen.
- Le placeholder `_PlaceholderScreen.tsx` est encore là mais plus utilisé dans le navigator. Peut être supprimé.

### Idées pour la suite (post-MVP)
- Animations Reanimated sur le cart count (bounce), like (heart pop), tab indicator (slide)
- Bottom sheet pour SizeFit au lieu de modal full-screen (`@gorhom/bottom-sheet`)
- Skeleton loaders pour les images Unsplash distantes
- Vrai login (Apple/Google) via `expo-auth-session`
- Pull-to-refresh sur le feed Community et le Home
- Thème dark mode (les colors switch dans `useTheme()`)
- Backend Spring Boot brancher sur les contexts (Cart, Favorites, Auth) — la couche data est déjà prête à être remplacée
