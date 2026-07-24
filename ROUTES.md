# Android_Test_Model — Screens & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_f1cf421c_20260724_094905/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Home | src/screens/HomeScreen.tsx | Premium SaaS landing page with sticky header, hero message, Get Started CTA, stats, horizontal collaboration cards, and feature preview. |
| Features | src/screens/FeaturesScreen.tsx | Material-styled analytics, community, and automation feature cards with orange accents and yellow highlights. |
| Pricing | src/screens/PricingScreen.tsx | Starter, Professional, and Enterprise pricing plan cards with feature lists, check icons, CTAs, and selected-plan state. |
| Testimonials | src/screens/TestimonialsScreen.tsx | Horizontally swipeable testimonial cards with avatars, companies, review text, yellow stars, and pagination indicators. |
| Resources | src/screens/ResourcesScreen.tsx | Searchable resource library backed by mock data and FlatList, with rows navigating to typed resource details. |
| ResourceDetail | src/screens/ResourceDetailScreen.tsx | Detail view for a selected resource using an id route param and a native back action. |
| Company | src/screens/CompanyScreen.tsx | Company mission screen with trust messaging and enterprise metrics. |
| Contact | src/screens/ContactScreen.tsx | Validated contact form with name, email, company, message, submit, reset, errors, and success state. |
| Login | src/screens/LoginScreen.tsx | Android-style authentication screen with email, password, forgot password, login, and Google sign-in actions. |
| NotFound | src/screens/NotFoundScreen.tsx | Fallback screen with a go-back action. |

## Navigation map
- MainDrawer -> Home (initial app load)
- Home -> Contact (tap “Get Started Free” CTA)
- Drawer -> Features (tap Features drawer item)
- Drawer -> Pricing (tap Pricing drawer item)
- Drawer -> Testimonials (tap Testimonials drawer item)
- Drawer -> Resources (tap Resources drawer item)
- Drawer -> Company (tap Company drawer item)
- Drawer -> Contact (tap Contact drawer item)
- Drawer -> Login (tap Login drawer item)
- Resources -> ResourceDetail (tap any resource list row)
- ResourceDetail -> previous screen (tap back arrow)
- NotFound -> previous screen (tap Go Back)

## Shared components
- src/components/HeaderBar.tsx — Sticky top bar with hamburger menu, centered Circle logo, and Material ripple feedback.
- src/components/PremiumButton.tsx — Reanimated scale button with primary, secondary, and ghost variants.
- src/components/SectionTitle.tsx — Reusable section eyebrow, title, and subtitle block.
- src/components/FeatureCard.tsx — Elevated Material feature card with icon, description, and metric.
- src/components/CollaborationCard.tsx — Floating dark collaboration card for horizontal hero carousel.
- src/components/TestimonialCard.tsx — Swipeable testimonial card with avatar and yellow star rating.
- src/components/PricingCard.tsx — Pricing plan card with highlighted Professional plan, checkmark features, and CTA.
- src/components/ResourceRow.tsx — Pressable resource list row with icon, metadata, and typed row navigation.

## Design tokens
- primary: #F97316
- primaryDark: #EA580C
- primaryLight: #FED7AA
- accent: #FACC15
- background: #FAFAFA
- surface: #FFFFFF
- card: #FFFFFF
- border: #D1D5DB
- textPrimary: #111111
- textSecondary: #4B5563
- textDisabled: #9CA3AF
- textInverse: #FFFFFF
- success: #16A34A
- warning: #EAB308
- error: #DC2626
- info: #2563EB
- primaryYellow: #FACC15
- secondaryYellow: #EAB308
- lightYellow: #FEF9C3
- primaryOrange: #F97316
- secondaryOrange: #EA580C
- lightOrange: #FED7AA
- primaryBlack: #111111
- secondaryBlack: #1F2937
- silver: #C0C0C0
- lightSilver: #E5E7EB
- darkSilver: #9CA3AF
- shadowColor: #000000

## Build verification
- npm install --legacy-peer-deps completed successfully.
- npx tsc --noEmit completed successfully twice with exit code 0.
- Cross-platform mobile project (iOS + Android) — preview runs entirely via expo start --web in the browser (platformOverride.js + ?forcePlatform= toggle simulates iOS/Android styling); no EAS build or native compile step is run here.
