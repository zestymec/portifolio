import type { ServiceSlug } from "@/data/profile";

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    filename: string;
    snippet: string;
  };
  bullets?: string[];
}

export interface NoteArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  readingTime: string;
  datePublished: string;
  dateModified: string;
  tags: string[];
  relatedProjectSlugs: string[];
  relatedServiceSlug: ServiceSlug;
  sections: NoteSection[];
  keyTakeaways: string[];
}

export const NOTES: NoteArticle[] = [
  {
    slug: "deep-linking-and-universal-links-in-react-native",
    title: "Deep linking and universal links in a React Native app",
    metaTitle: "Deep Linking & Universal Links in React Native | zestymec",
    metaDescription:
      "How to wire universal links, custom URL schemes, and notification-to-screen routing in React Native for iOS and Android. Read the guide.",
    summary:
      "Deep linking and universal links let users jump straight from a web URL or push notification into a specific screen inside a React Native app instead of landing on a generic home screen. Getting this reliable across iOS and Android requires synchronized domain verification, typed navigation mapping, and cold-start URL handling.",
    readingTime: "5 min read",
    datePublished: "2026-11-18",
    dateModified: "2026-12-04",
    tags: ["React Native", "TypeScript", "iOS", "Android", "Deep Linking"],
    relatedProjectSlugs: ["alkhidmat-mobile-apps"],
    relatedServiceSlug: "react-native-mobile-app-development",
    sections: [
      {
        heading: "Why custom URL schemes are not enough on mobile",
        paragraphs: [
          "Custom URL schemes such as myapp://campaigns/42 work well when a link is opened strictly from another installed app, but they fail gracefully nowhere on the open web. If a user taps a custom-scheme link inside a mobile browser or messaging app without the application installed, the operating system shows an error or leaves the user stuck on a dead link.",
          "Universal Links on iOS and App Links on Android solve this by tying standard HTTPS URLs to your mobile application. When the app is installed, the OS intercepts matching HTTPS paths and launches the native screen directly. When the app is not installed, the exact same link opens the corresponding web page in the browser.",
          "While maintaining production iOS and Android apps and structuring a new TypeScript React Native build, treating HTTPS URLs as the primary routing contract kept web sharing, push notifications, and in-app navigation aligned.",
        ],
      },
      {
        heading: "Configuring domain verification for iOS and Android",
        paragraphs: [
          "Both platforms require cryptographic proof that the mobile app belongs to the web domain. On iOS, you host an apple-app-site-association JSON file at /.well-known/apple-app-site-association with the Associated Domains entitlement enabled in Xcode. On Android, you host /.well-known/assetlinks.json containing your app package ID and signing certificate SHA-256 fingerprints, paired with autoVerify intent filters in AndroidManifest.xml.",
          "A common mistake during TestFlight and release testing is forgetting that debug and production builds often use different signing keys or bundle identifiers. Keeping separate fingerprints in assetlinks.json and verifying entitlements in Xcode before submitting builds to TestFlight prevents silent fallback to Safari or Chrome.",
        ],
        code: {
          language: "json",
          filename: "apple-app-site-association (example)",
          snippet: `{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAMID.org.example.mobile",
        "paths": ["/campaigns/*", "/appeals/*", "/profile"]
      }
    ]
  }
}`,
        },
      },
      {
        heading: "Mapping incoming paths with typed React Navigation",
        paragraphs: [
          "Once the operating system hands a URL to React Native, React Navigation needs a deterministic linking configuration that maps web paths to typed screen names and route parameters. Defining a strict RootStackParamList in TypeScript prevents mismatches between what a notification payload or URL passes and what the destination screen expects.",
          "When building screens from Figma such as campaign detail views, cart, checkout, and pledge management, keeping URL slugs predictable makes sharing simple. If a campaign detail screen uses a slug parameter, the same slug powers WhatsApp, Facebook, and X share links from inside the app and resolves back into the exact campaign screen when another user taps that shared URL.",
        ],
        code: {
          language: "tsx",
          filename: "navigation/linking.ts",
          snippet: `import type { LinkingOptions } from "@react-navigation/native";

export type RootStackParamList = {
  Home: undefined;
  Campaigns: { category?: string };
  CampaignDetail: { slug: string };
  Cart: undefined;
  Profile: undefined;
};

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["https://example.org", "myapp://"],
  config: {
    screens: {
      Home: "",
      Campaigns: "campaigns",
      CampaignDetail: "campaigns/:slug",
      Cart: "cart",
      Profile: "profile",
    },
  },
};`,
        },
      },
      {
        heading: "Handling cold starts and notification-to-screen redirection",
        paragraphs: [
          "Deep links arrive through two very different lifecycles: warm state (the app is already running in memory and receives a URL event) and cold start (the user launches the app from a closed state by tapping a link or a push notification). If your navigation tree is still mounting or waiting on splash-screen initialization, firing navigation immediately drops the route.",
          "For push notifications that carry rich images and deep-link targets, both getInitialNotification (cold start) and foreground/background notification press listeners should feed into the same path resolver. Storing a pending route until the NavigationContainer reports onReady guarantees that splash checks, authentication state, and typed navigation never race against each other.",
          "On iOS especially, testing cold-start universal links from Notes, Mail, and Safari on real devices via Xcode and TestFlight catches edge cases that simulators rarely reproduce, such as Universal Link caching delays after domain file updates.",
        ],
        code: {
          language: "ts",
          filename: "navigation/pendingRoute.ts",
          snippet: `export function parseTargetPath(rawUrl?: string | null): {
  screen: "CampaignDetail" | "Campaigns" | "Home";
  params?: Record<string, string>;
} {
  if (!rawUrl) return { screen: "Home" };

  try {
    const parsed = new URL(rawUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments[0] === "campaigns" && segments[1]) {
      return { screen: "CampaignDetail", params: { slug: segments[1] } };
    }
    if (segments[0] === "campaigns") {
      return { screen: "Campaigns" };
    }
  } catch {
    return { screen: "Home" };
  }

  return { screen: "Home" };
}`,
        },
      },
      {
        heading: "Testing deep links with Jest and real-device QA",
        paragraphs: [
          "Separating URL parsing into pure TypeScript functions lets you cover every supported route and malformed fallback with fast Jest unit tests before touching a physical device. Whenever a new slug structure is introduced on the web side, adding a unit test ensures the mobile router handles it cleanly.",
          "After unit tests pass, verify three paths on real hardware before releasing: tapping an HTTPS link when the app is closed, tapping a link while the app sits in the background, and opening a push notification with an attached image and target slug. Together, unit-tested parsing and device QA keep mobile routing dependable in production.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat HTTPS Universal Links and App Links as the primary routing contract so shared links work whether the app is installed or not.",
      "Keep iOS Associated Domains and Android assetlinks.json SHA-256 fingerprints aligned with your release and TestFlight signing configs.",
      "Queue cold-start URLs and notification redirects until the navigation container is ready to avoid dropped routes.",
      "Isolate URL-to-screen parsing in pure TypeScript helpers so Jest tests catch broken slugs early.",
    ],
  },
  {
    slug: "dynamic-tender-and-document-pages-in-nextjs",
    title: "Building dynamic tender and document pages in Next.js with backend APIs",
    metaTitle: "Dynamic Tender & Document Pages in Next.js | zestymec",
    metaDescription:
      "Architecture notes on building tabbed procurement portals, type filters, paginated award tables, and dynamic tender detail pages in Next.js.",
    summary:
      "A procurement and tenders portal needs more than a static list of links: vendors expect instant type filtering, dedicated detail pages with downloadable documents, and a paginated award winners table. Structuring this in Next.js around clean backend API contracts keeps both user navigation and search engine indexing fast and predictable.",
    readingTime: "5 min read",
    datePublished: "2026-11-24",
    dateModified: "2026-12-04",
    tags: ["Next.js", "TypeScript", "REST APIs", "CSS Modules", "Technical SEO"],
    relatedProjectSlugs: ["alkhidmat-procurement-and-tenders", "alkhidmat-gaza-orphan-care"],
    relatedServiceSlug: "full-stack-web-development",
    sections: [
      {
        heading: "Structuring the procurement hub around tabs and filters",
        paragraphs: [
          "Procurement portals typically serve two distinct audiences: prospective suppliers searching for open tenders by category, and stakeholders reviewing completed awards for transparency. Grouping these into a tabbed layout—Active Tenders alongside an Award Winners view—keeps the interface uncluttered while letting each tab optimize for its own data shape.",
          "On the Active Tenders view, type filters allow suppliers to narrow listings without scrolling through unrelated categories. One important detail for accessibility and SEO is ensuring that core tender content remains crawlable in the HTML rather than hiding everything behind opaque client-only state. Using semantic buttons or links with clear active states and stable keys ensures keyboard users and crawlers navigate smoothly.",
        ],
      },
      {
        heading: "Designing dynamic tender detail pages with downloadable documents",
        paragraphs: [
          "When a vendor clicks into a specific tender, they should land on a dedicated URL slug rather than an unshareable modal. A dynamic route such as /tenders/[slug] allows direct bookmarking, clean browser back-button behavior, and structured metadata per tender.",
          "Inside the detail view, the page combines summary metadata (reference code, category, submission deadline, status) with a structured list of downloadable attachments such as tender notices, specification sheets, and corrigenda. Defensive rendering is critical when consuming backend dashboard APIs: optional fields or empty document arrays should render clear fallback states rather than throwing runtime errors.",
        ],
        code: {
          language: "tsx",
          filename: "types/procurement.ts",
          snippet: `export interface TenderDocument {
  id: string;
  title: string;
  fileUrl: string;
  fileType?: string;
}

export interface TenderDetail {
  slug: string;
  referenceNo: string;
  title: string;
  tenderType: string;
  closingDate: string;
  summary: string;
  documents: TenderDocument[];
}

export interface AwardWinnerRow {
  id: string;
  tenderTitle: string;
  vendorName: string;
  awardDate: string;
  category: string;
}`,
        },
      },
      {
        heading: "Building a responsive, paginated Award Winners data table",
        paragraphs: [
          "Award Winners data grows continuously over time, so loading hundreds of historical rows into a single unpaginated table degrades both readability and mobile usability. Integrating server- or API-driven pagination keeps payload sizes small and response times consistent.",
          "On desktop viewports, a clean HTML table with proper <thead>, <th scope='col'>, and aligned columns is the clearest way to scan vendor names, categories, and dates. On narrow mobile screens, wrapping the table in an accessible horizontal scroll container—or adapting rows with clear labels via CSS Modules—prevents layout overflow without truncating essential tender titles.",
        ],
        code: {
          language: "tsx",
          filename: "components/AwardWinnersTable.tsx",
          snippet: `interface AwardTableProps {
  rows: AwardWinnerRow[];
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export function AwardWinnersTable({
  rows,
  page,
  totalPages,
  onPageChange,
}: AwardTableProps) {
  return (
    <div className="tableWrapper">
      <table>
        <thead>
          <tr>
            <th scope="col">Tender</th>
            <th scope="col">Category</th>
            <th scope="col">Awarded To</th>
            <th scope="col">Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.tenderTitle}</td>
              <td>{row.category}</td>
              <td>{row.vendorName}</td>
              <td>{row.awardDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <nav aria-label="Award winners pagination">
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </nav>
    </div>
  );
}`,
        },
      },
      {
        heading: "API resilience, CSS Modules, and SEO slug hygiene",
        paragraphs: [
          "When a Next.js front end pulls campaign, appeal, or procurement records from a backend dashboard API, normalizing responses in a typed adapter layer protects UI components from unexpected API shape changes. For example, mapping document URLs and sanitizing slug strings in one helper avoids duplicating null checks across multiple components.",
          "Using CSS Modules alongside clean Next.js routing keeps styles scoped to each portal section without leaking rules into unrelated pages. Combined with descriptive, lowercase, hyphenated URL slugs and clear page headings, both suppliers and search engines can discover active tenders and official documents reliably.",
        ],
      },
    ],
    keyTakeaways: [
      "Give every tender its own dynamic slug route (/tenders/[slug]) instead of hiding specifications inside modals.",
      "Normalize backend dashboard API payloads in a typed TypeScript adapter before passing them to UI components.",
      "Paginate Award Winners tables and preserve semantic table markup with responsive overflow handling.",
      "Pair CSS Modules with descriptive SEO slugs and HTML sitemap links for clean discoverability.",
    ],
  },
  {
    slug: "backend-controlled-force-update-popups-in-react-native",
    title: "Backend-controlled force-update popups in a React Native app",
    metaTitle: "Force-Update Popups in React Native | zestymec",
    metaDescription:
      "How to build a backend-controlled version check and daily-throttled force-update modal in React Native without annoying returning users.",
    summary:
      "Shipping mobile fixes does not guarantee users update right away. A backend-controlled force-update popup lets your team require critical upgrades for outdated builds while throttling optional update prompts to once per day using local storage.",
    readingTime: "5 min read",
    datePublished: "2026-11-30",
    dateModified: "2026-12-04",
    tags: ["React Native", "TypeScript", "iOS", "Android", "Mobile UX"],
    relatedProjectSlugs: ["alkhidmat-mobile-apps"],
    relatedServiceSlug: "react-native-mobile-app-development",
    sections: [
      {
        heading: "Why mobile apps need remote version policies",
        paragraphs: [
          "Unlike web deployments where refreshing the browser delivers your latest Next.js bundle instantly, mobile releases sit behind App Store and Google Play rollout delays and user auto-update settings. If a backend API changes or a checkout bug is patched, older app versions can continue sending traffic for weeks.",
          "Hardcoding update alerts inside the mobile binary does not help once a build is already on user devices. Instead, exposing a lightweight remote version endpoint lets the backend communicate two thresholds per platform: a minimum supported version (blocking update) and a latest recommended version (soft reminder).",
        ],
      },
      {
        heading: "Comparing semantic versions safely on iOS and Android",
        paragraphs: [
          "Never compare version strings alphabetically: '1.10.0' < '1.2.0' evaluates to true in plain string comparison. Splitting semantic version strings into numeric major, minor, and patch segments ensures accurate comparisons across both iOS CFBundleShortVersionString and Android versionName.",
          "Your backend response should separate iOS and Android rules because store review timelines and hotfix releases rarely align to the exact same version number on both platforms.",
        ],
        code: {
          language: "ts",
          filename: "utils/versionCompare.ts",
          snippet: `export function compareSemver(current: string, target: string): number {
  const a = current.split(".").map((n) => parseInt(n, 10) || 0);
  const b = target.split(".").map((n) => parseInt(n, 10) || 0);
  const length = Math.max(a.length, b.length);

  for (let i = 0; i < length; i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }

  return 0;
}`,
        },
      },
      {
        heading: "Throttling optional prompts to once a day",
        paragraphs: [
          "Showing an update modal on every single app launch frustrates users when the update is optional. In production React Native work, storing the last-shown calendar date (or 24-hour timestamp) in AsyncStorage limits soft update prompts to once per day while still enforcing blocking updates immediately whenever the installed build falls below the minimum supported version.",
          "Notice the distinction in user control: for a mandatory update, the modal disables hardware back dismissal on Android and offers only the store redirect button. For a soft daily reminder, the user gets a clear 'Later' button that records today's date in AsyncStorage and closes cleanly.",
        ],
        code: {
          language: "ts",
          filename: "services/versionCheck.ts",
          snippet: `import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { compareSemver } from "../utils/versionCompare";

const LAST_PROMPT_KEY = "app_update_last_prompt_date";

interface RemoteVersionPolicy {
  minSupportedVersion: string;
  latestVersion: string;
  storeUrl: string;
  forceUpdate: boolean;
}

export async function evaluateUpdatePrompt(
  currentVersion: string,
  policy: RemoteVersionPolicy
): Promise<{ shouldShow: boolean; isBlocking: boolean; storeUrl: string }> {
  const belowMinimum = compareSemver(currentVersion, policy.minSupportedVersion) < 0;
  const isBlocking = policy.forceUpdate && belowMinimum;

  if (isBlocking) {
    return { shouldShow: true, isBlocking: true, storeUrl: policy.storeUrl };
  }

  const hasNewer = compareSemver(currentVersion, policy.latestVersion) < 0;
  if (!hasNewer) {
    return { shouldShow: false, isBlocking: false, storeUrl: policy.storeUrl };
  }

  const today = new Date().toISOString().slice(0, 10);
  const lastShown = await AsyncStorage.getItem(LAST_PROMPT_KEY);
  if (lastShown === today) {
    return { shouldShow: false, isBlocking: false, storeUrl: policy.storeUrl };
  }

  await AsyncStorage.setItem(LAST_PROMPT_KEY, today);
  return {
    shouldShow: true,
    isBlocking: false,
    storeUrl: policy.storeUrl || (Platform.OS === "ios" ? "" : ""),
  };
}`,
        },
      },
      {
        heading: "Handling store links, network errors, and Jest tests",
        paragraphs: [
          "Version checks should fail open rather than locking users out when a device is offline or the version endpoint times out. Wrapping the check in a try/catch block ensures a temporary network drop never traps a donor or customer on launch.",
          "Finally, writing Jest unit tests for compareSemver and the once-a-day AsyncStorage guard verifies edge cases—such as crossing midnight, multi-digit minor versions like 2.10.0 vs 2.9.4, and force-update overrides—before builds go out through TestFlight and App Store review.",
        ],
      },
    ],
    keyTakeaways: [
      "Always compare major, minor, and patch numbers numerically instead of using string comparison.",
      "Separate platform rules so iOS and Android can independently specify minimum and latest versions.",
      "Throttle non-blocking update prompts to once per day via AsyncStorage to protect user experience.",
      "Fail open on network errors so offline users are never locked out of the app.",
    ],
  },
];

export function getNoteBySlug(slug: string): NoteArticle | undefined {
  return NOTES.find((note) => note.slug === slug);
}
