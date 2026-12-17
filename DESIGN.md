Sylora — Product & UI Design Specification
Working product name: Sylora
Tagline: Learn Sylheti, naturally.
Product type: Beginner-friendly Sylheti language-learning web application
Status: Initial product and design specification

1. Product identity
Name
Sylora is a modern, friendly working name inspired by Sylheti. It is short, easy to say, and suitable for a digital learning brand.

Brand promise: Make learning everyday Sylheti approachable through useful words, clear transliteration, practical phrases, audio, and short interactive lessons.

Important: Sylora is a proposed project name, not a verified trademark or available domain. Check domain, social handle, and trademark availability before public launch.
Tagline
Learn Sylheti, naturally.
Audience
- Primary audience: children and beginners.
- Secondary audience: anyone curious about Sylheti or reconnecting with the language.
- Assume learners may not read Sylheti script.
- Keep instructions simple, encouraging, and easy to understand.
Learning-content display for the first release
Show:
1. Sylheti pronunciation written in English letters (transliteration).
2. English meaning.
3. Optional audio pronunciation when an approved recording is available.
Do not invent a single “correct” spelling for spoken Sylheti. Transliteration can vary. Store regional variants and editorial notes where appropriate. The first release can use a consistent house style while allowing content editors to record alternatives.
2. Product goals
1. Help a complete beginner learn useful Sylheti words and phrases.
2. Teach language through short, achievable lessons.
3. Build confidence with audio and practical examples.
4. Help learners remember vocabulary through revision and quizzes.
5. Let administrators add and maintain accurate learning content.
6. Work well on mobile, tablet, and desktop.
Non-goals for the first release
- Automated AI conversation tutor.
- Speech-recognition pronunciation grading.
- Social feed, public chat, or leaderboards.
- Paid subscriptions and payment processing.
- Claims of formal CEFR certification.
These can be considered after the core learning experience is stable.
3. Brand and visual direction
Personality
- Friendly, calm, welcoming, and encouraging.
- Modern educational product, not a childish cartoon interface.
- Culturally respectful without relying on decorative stereotypes.
- Clear and readable before decorative.
Suggested color palette
Token	Hex	Use
brand	#256B55	Primary actions, active navigation
brand-dark	#194C3D	Hover states, strong emphasis
brand-soft	#E8F3EE	Soft backgrounds, selected states
accent	#F2B84B	Progress highlights and small accents
page	#F7F8F5	Main application background
surface	#FFFFFF	Cards, panels, dialogs
text	#202923	Main text
muted	#68736C	Secondary text
border	#E3E9E4	Borders and dividers
danger	#C94B4B	Destructive actions and errors
success	#2F855A	Correct answers and success states
Use the green palette as the visual anchor. Use the yellow accent sparingly. Always check text contrast; never communicate correctness or status by color alone.
Typography
- Use a highly readable sans-serif such as Inter or Manrope.
- Use clear heading hierarchy and comfortable line height.
- Avoid tiny text, all-caps paragraphs, and overly decorative type.
- Ensure transliteration is visually prominent and easy to read aloud.
Shape and spacing
- Rounded cards: approximately 16–20px.
- Buttons and inputs: approximately 10–12px radius.
- Use consistent spacing based on a 4px scale.
- Keep content widths comfortable; avoid very long text lines.
- Use subtle borders and restrained shadows.
Iconography and illustration
- Use one consistent icon family, such as Lucide.
- Prefer simple, friendly illustrations for empty states and lesson categories.
- Use real, reviewed audio recordings for pronunciation; do not imply an audio feature exists when no audio file is available.
4. Information architecture
Public pages
- / — Landing page
- /about — About Sylora and the learning approach
- /login — Sign in
- /register — Create account
Learner pages
- /learn — Learner home and recommended next lesson
- /learn/levels — Learning levels
- /learn/lessons — Lesson catalogue
- /learn/lessons/[lessonId] — Lesson player
- /learn/vocabulary — Vocabulary library
- /learn/phrases — Useful phrases
- /learn/review — Revision practice
- /learn/progress — Learning progress
- /learn/bookmarks — Saved words and phrases
- /profile — Learner profile and preferences
Admin pages
- /admin — Admin overview
- /admin/lessons — Manage lessons
- /admin/vocabulary — Manage vocabulary
- /admin/categories — Manage categories
- /admin/quizzes — Manage quiz questions
- /admin/users — Manage users (if required)
Protect learner and admin routes on the server/API. Hiding a navigation link is not authorization.
5. Core user experience
First-time learner journey
1. Learner visits the landing page.
2. Learner understands what Sylora teaches and starts learning.
3. Learner registers or signs in.
4. Learner selects or confirms a beginner learning path.
5. Learner opens a short lesson.
6. Learner studies a word or phrase, sees its English meaning, and listens to audio if available.
7. Learner answers a short quiz.
8. Learner sees a clear result and the next suggested step.
9. Progress is saved to the learner account.
Allow visitors to explore a small sample lesson before requiring registration if practical.
Lesson experience
Each lesson should be short and focused. A lesson may contain:
- A short introduction.
- Vocabulary cards.
- Phrase examples.
- Audio controls when audio exists.
- One or more question types.
- A completion screen with score and next step.
Show progress within the lesson. Provide clear back, next, replay, and exit controls. Do not punish learners for mistakes; explain the correct answer in simple language.
Beginner content structure
Suggested initial categories:
- Greetings and introductions
- Family and people
- Numbers
- Food and drink
- Home and everyday objects
- Places and directions
- Time and daily routines
- Common questions
- Polite expressions
- Everyday conversations
Suggested levels:
- Beginner
- Elementary
- Intermediate (later expansion)
Do not label content with a formal proficiency standard unless it has been properly mapped and reviewed.
6. Page design requirements
Landing page
Sections:
1. Header with Sylora wordmark, navigation, sign-in, and primary CTA.
2. Hero with the headline “Start speaking Sylheti, one word at a time.”
3. Short explanation and “Start learning” CTA.
4. Example vocabulary card showing transliteration and English meaning.
5. “How it works” in three simple steps.
6. Learning categories preview.
7. Encouraging final CTA.
8. Footer with About, contact, and relevant links.
Keep the page focused. Avoid fake learner counts, testimonials, ratings, or statistics.
Learner dashboard
- Welcome message.
- Continue-learning card.
- Current level and progress.
- Daily learning goal (optional and configurable).
- Recent lessons.
- Suggested vocabulary review.
- Saved words shortcut.
Do not display fabricated progress or streak data. Use real API data or a clear empty state.
Vocabulary page
- Search by transliteration or English meaning.
- Filter by category and level.
- Vocabulary cards show transliteration, English meaning, and audio control only when audio is available.
- Show regional variants or notes when supplied by the content team.
- Allow bookmarking for signed-in learners.
Lesson player
- One main learning activity at a time.
- Visible lesson title and progress.
- Large readable word/phrase.
- English meaning.
- Optional audio playback.
- Clear answer feedback.
- Keyboard-accessible controls.
- Completion summary.
Admin interface
- Consistent dashboard layout with sidebar navigation.
- Tables with search, filters, pagination, and clear empty/loading/error states.
- Separate create/edit forms or reusable modals.
- Validate required fields on both client and server.
- Confirm destructive actions.
- Show publication status and content review status.
7. Interaction and accessibility
- Design mobile-first and support small screens.
- All interactive elements must be keyboard accessible.
- Provide visible focus states.
- Use semantic headings, buttons, labels, and form controls.
- Associate every input with a label.
- Provide useful validation and error messages.
- Do not rely only on color, sound, or animation to convey meaning.
- Respect reduced-motion preferences.
- Audio controls need accessible labels and play/pause state.
- Avoid autoplay audio.
- Ensure adequate contrast and readable font sizes.
UI states required
Every data-driven page should consider:
- Loading
- Empty
- Success
- Validation error
- Network/server error
- Unauthorized/forbidden
- Not found
8. Suggested content model
A vocabulary item should be able to represent variation rather than assuming one universal spelling.

Example conceptual shape:
{
  _id: "...",
  transliteration: "Assalamu alaikum",
  englishMeaning: "Peace be upon you",
  categoryId: "...",
  level: "beginner",
  audioUrl: null,
  variants: [],
  usageExample: {
    transliteration: "",
    englishMeaning: ""
  },
  notes: "",
  status: "draft",
  createdAt: "...",
  updatedAt: "..."
}
A lesson can contain ordered learning activities and reference vocabulary or quiz content. Keep user progress separate from lesson content so progress can be tracked per learner.

The exact schema should be finalized during backend planning.
9. Frontend and backend architecture
Selected stack
Frontend
- Next.js App Router
- React
- JavaScript (not TypeScript)
- Tailwind CSS
- HeroUI
Backend
- Node.js
- Express.js
- REST API
Database
- MongoDB using the official MongoDB Node.js driver unless the project owner explicitly chooses otherwise.
Architecture principles
- Keep frontend and backend as separate applications.
- Frontend communicates with backend through a centralized API layer.
- Keep secrets on the server; never expose database credentials or private tokens in client code.
- Validate and authorize every protected backend operation.
- Use environment variables for configuration.
- Keep reusable UI components separate from route/page components.
- Use consistent API response and error formats.
- Store audio using a suitable file/object storage service; keep only its URL and metadata in MongoDB.
10. Definition of done
A feature is complete when:
- It works on mobile and desktop.
- It uses real backend data where applicable.
- Loading, empty, error, and success states are handled.
- Forms have client-side and server-side validation.
- Protected operations enforce authorization on the server.
- Keyboard and basic accessibility checks pass.
- No fake data is presented as real user progress or content.
- The feature has been manually tested in its expected user flows.
11. Product principles
1. Accuracy over volume: publish fewer reviewed words rather than large amounts of uncertain content.
2. Respect variation: allow regional and spelling variants.
3. Beginner first: explain concepts simply and avoid overwhelming screens.
4. Practice matters: prioritize recall, listening, and practical phrases.
5. Honest feedback: never fabricate audio, progress, or learning outcomes.
6. Accessible by default: make the product usable for learners with different needs.