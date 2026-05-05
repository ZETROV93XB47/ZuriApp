# Zury Client — Guide d'implémentation

App mobile e-commerce premium pour la marque ZURY (mode high fashion).
Style : noir / blanc / rouge, minimal, club privé, photos premium.

## Stack technique

| Brique | Choix |
|---|---|
| Runtime | Expo SDK 54 (managed) |
| Langage | TypeScript strict |
| Package manager | **npm** (compatibilité Expo) |
| Navigation | React Navigation v7 (native-stack + bottom-tabs) |
| State | React Context + hooks (Cart, Favorites, Auth) |
| Storage | `@react-native-async-storage/async-storage` (onboarding flag, auth flag) |
| Icônes | `@expo/vector-icons` (Feather, Ionicons, MaterialCommunityIcons, FontAwesome5) |
| Animations | `react-native-reanimated` v4 + `react-native-gesture-handler` |
| Gradients | `expo-linear-gradient` |
| Blur | `expo-blur` |
| Haptics | `expo-haptics` |
| Images | URLs Unsplash via `src/data/images.ts` (couche d'abstraction) |

## Règles strictes

- **TypeScript strict** : pas de `any`. Tout typer. Définir le type dans `src/types/` avant le composant.
- **Theme centralisé** : aucune couleur, espacement, typo hardcodés hors de `src/theme/`. Importer via `colors`, `spacing`, `typography`, `radius`, `shadows`.
- **Composants réutilisables** : si on copie 2× un pattern, on le factorise dans `src/components/`.
- **Pas de styles inline complexes** : `StyleSheet.create`. `gap` et flex OK inline.
- **Nommage** : PascalCase pour composants, camelCase pour fonctions, UPPER_SNAKE pour énums/const.
- **Navigation typée** : `RootStackParamList`, `MainTabsParamList`, `OnboardingStackParamList` exportés depuis `src/navigation/types.ts`. Toujours typer `useNavigation<NativeStackNavigationProp<RootStackParamList>>()`.
- **Mocks isolés** : tous les mocks dans `src/data/`. Aucune donnée hardcodée dans les screens.
- **Images** : passer **uniquement** par `src/data/images.ts`. Jamais d'URL Unsplash en dur dans un screen.
- **Pas de feedback de tâche dans le code** : pas de commentaires "// added for X", "// TODO from prompt". Le `git log` est la source.
- **Imports relatifs** : pas d'alias babel pour rester compatible Metro sans config supplémentaire.

## Direction artistique

### Palette (centralisée dans `theme/colors.ts`)
- Blanc principal : `#FFFFFF`
- Noir principal : `#050505`
- Noir secondaire : `#111111`
- Rouge accent : `#D80000` — **réservé** : CTA principal, élément actif nav, likes, badges, alerts
- Gris texte secondaire : `#777777`
- Gris bordures : `#EAEAEA`
- Gris fond carte : `#F5F5F5`
- Doré VIP : `#C9A45C`

### Typographie
- Police système (SF Pro / Roboto) — pas de custom font pour le MVP
- Logo `ZURY` : uppercase, letter-spacing 6+, fontWeight 700
- Titres section : uppercase, letter-spacing 1.6
- Beaucoup de letter-spacing, textes courts, priorité aux images

### Layout
- Header blanc, logo centré, icônes fines (Feather size 20-22)
- Cartes produit : photo carré-ish + nom 13px + prix 13px (très épuré)
- Grille produit : **2 colonnes** avec `spacing.base` de gap
- Bottom nav minimal, indicateur rouge sous l'icône active
- Cartes noires pour VIP / drops / exclusives (gradient noir → noir secondaire)
- Coins arrondis `radius.md` (8) pour la plupart, `radius.lg` (16) pour cards premium

## Structure du projet

```
src/
  components/      # Composants réutilisables
  context/         # Cart, Favorites, Auth
  data/            # Tous les mocks + images abstraction
  navigation/      # RootNavigator, MainTabs, OnboardingStack, types
  screens/
    Splash/        Onboarding/   Home/      Shop/        Product/
    Cart/          Community/    AIStylist/ Profile/     Search/
  theme/           # colors, typography, spacing, radius, shadows, index
  types/           # product, user, post, challenge, order, outfit, notification, stylist
  utils/           # format helpers (price, count, countdown)
```

## Composants disponibles (à réutiliser, pas à recréer)

| Composant | Usage |
|---|---|
| `ScreenContainer` | Wrapper SafeArea + scroll/static + bg control |
| `AppHeader` | Header standard ou variant `detail` / `titled` / `transparent` |
| `BottomTabBar` | Custom tab bar (utilisée par MainTabs) |
| `PrimaryButton` | Bouton CTA. Variants: `primary` (noir), `secondary`, `red`, `ghost`, `gold`. Tailles: `sm`/`md`/`lg` |
| `ProductCard` | Carte produit grille (image + nom + prix + favori) |
| `MiniProductCard` | Carte produit horizontale (cart, total look) |
| `CategoryCard` | Image + overlay + label uppercase |
| `HeroBanner` | Hero plein écran avec overline + titre + CTA |
| `SectionHeader` | Titre uppercase + action "Voir tout" |
| `CountdownTimer` | Compte à rebours JOURS/HEURES/MIN/SEC, variants light/dark |
| `VIPCard` | Carte noire avec gradient, niveau, points, progress bar dorée |
| `ChallengeCard` | Image fullbleed + titre + meta (jours, joined) |
| `LookCard` | Card outfit avec overlay user (avatar + nom + taille + likes) |
| `ProfileMenuItem` | Ligne menu profile (icône + label + chevron + badge optionnel) |
| `OrderProgress` | Stepper Ordered → Prepared → Shipped → Delivered |
| `EmptyState` | Empty state centré (icône + titre + message + CTA) |
| `SearchBar` | Input recherche avec icône loupe |
| `SizeSelector` | Boutons tailles, état actif noir, recommended liseré rouge |
| `ColorSelector` | Pastilles couleurs |
| `Accordion` | Section déroulante ou lien (chevron) |
| `Chip` / `ChipRow` | Pills filtre (active = noir) |
| `FloatingProductTag` | Tag flottant sur photo (point ou expanded) |

## Contexts

- `useAuth()` → `state` (LOADING / ONBOARDING / UNAUTHENTICATED / AUTHENTICATED), `login()`, `logout()`, `completeOnboarding()`, `user`
- `useCart()` → `items`, `count`, `subtotal`, `addItem`, `addItems`, `removeItem`, `updateQuantity`, `clear`
- `useFavorites()` → `productIds`, `outfitIds`, `toggleProduct`, `toggleOutfit`, `isProductFavorite`, `isOutfitFavorite`

## Données mock disponibles

- `products` (`src/data/products.ts`) — 13 produits ZURY avec images, prix, couleurs, tailles
- `productById(id)` — helper de lookup
- `newArrivals`, `trending`, `limitedDrops` — slices pré-filtrées
- `categories` — 8 catégories shop
- `currentUser` (Gold, 780 pts) + `communityUsers` (Sarah, Alex, Joanna, Maria, Emma, Leo)
- `communityPosts` — feed Instagram-style avec product tags
- `outfits` — looks shoppables avec total price
- `challenges` (3) + `groupBuyDeals` + `communityDrop`
- `orders` (1 in transit + 1 delivered) + `addresses` (3) + `paymentMethods` (4)
- `notifications` (6) + `stylistResults` (4) + `noThinkOptions` (5)
- `recentSearches` + `popularSearches`
- `homeHero` + `limitedDrop` (banners)

## Conventions screens

- Toujours wrapper avec `<ScreenContainer scroll background>` et `<AppHeader variant=...>`
- Padding horizontal standard : `spacing.lg` (20)
- Espacement vertical entre sections : `spacing.xl` (24)
- Pour les sections horizontales scroll : `<ScrollView horizontal showsHorizontalScrollIndicator={false}>` + `paddingHorizontal: spacing.lg`
- CTA principal en bas d'écran (Product Detail, Cart, Checkout) : sticky bottom avec `borderTop` léger
- Pas d'écran vide : toujours quelque chose à afficher (utiliser `EmptyState`)

## Commandes

```bash
npm start            # Expo dev server
npm run ios          # iOS simulator
npm run android      # Android emulator
npm run tsc          # Type-check (strict)
```

## État du projet

Voir `progress.md` pour SITREP, listes de tâches et remarques.
